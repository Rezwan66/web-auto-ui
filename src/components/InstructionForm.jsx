import { useEffect, useMemo, useRef, useState } from 'react';
import { generateScriptOllama, runPythonCode } from '../api';
import CodeViewer from './CodeViewer';
import { FaChevronDown, FaChevronUp, FaCode, FaRobot, FaTimes } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useLocation } from 'react-router-dom';
import extractPageMetadata from '../utils/ExtractPageMetadata';
import useUseCase from '../hooks/useUseCase';
import { loadIteration, saveIteration } from '../utils/LocalStorage';

const EXAMPLE_PROMPTS = {
  '/form': [
    'Fill the title and story fields, then click Post',
    'Enter a short test blog post and submit the form',
  ],
  '/products': [
    'Add the first product to the cart',
    'Find a product and click its Add to Cart button',
  ],
  '/checkout': [
    'Apply promo code SAVE10 and proceed to checkout',
    'Enter coupon SAVE10 and click Apply',
  ],
  '/login': [
    'Enter email and password, then click Login',
  ],
};

function buildDemoSeleniumScript(promptText, metadata) {
  const url = metadata?.url || window.location.href;
  const fields = metadata?.fields || [];
  const buttons = metadata?.buttons || [];

  const lines = [
    '# Sample Selenium script generated in standalone demo mode',
    `# Prompt: ${promptText || 'Automate the current page'}`,
    'from selenium import webdriver',
    'from selenium.webdriver.common.by import By',
    'from selenium.webdriver.support.ui import WebDriverWait',
    'from selenium.webdriver.support import expected_conditions as EC',
    '',
    'driver = webdriver.Chrome()',
    'wait = WebDriverWait(driver, 10)',
    '',
    'try:',
    `    driver.get("${url}")`,
    '',
  ];

  fields.slice(0, 3).forEach((field, idx) => {
    const selector = field.id
      ? `By.ID, "${field.id}"`
      : field.name
        ? `By.NAME, "${field.name}"`
        : `By.CSS_SELECTOR, "${field.selector}"`;
    const sampleValue =
      field.type === 'email'
        ? 'demo@example.com'
        : field.type === 'password'
          ? 'secret123'
          : field.name === 'enterCouponText'
            ? 'SAVE10'
            : `Sample input ${idx + 1}`;
    lines.push(
      `    el_${idx + 1} = wait.until(EC.presence_of_element_located((${selector})))`,
      `    el_${idx + 1}.clear()`,
      `    el_${idx + 1}.send_keys("${sampleValue}")`,
      ''
    );
  });

  if (buttons.length > 0) {
    const btn = buttons[0];
    const selector = btn.id
      ? `By.ID, "${btn.id}"`
      : `By.CSS_SELECTOR, "${btn.selector}"`;
    lines.push(
      `    # Click "${(btn.text || btn.id || 'button').trim().slice(0, 40)}"`,
      `    submit_btn = wait.until(EC.element_to_be_clickable((${selector})))`,
      '    submit_btn.click()',
      ''
    );
  }

  lines.push('finally:', '    driver.quit()');
  return lines.join('\n');
}

const InstructionForm = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [promptInput, setPromptInput] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [savedMetricId, setSavedMetricId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [showMetadata, setShowMetadata] = useState(false);
  const [metadataPreview, setMetadataPreview] = useState(null);

  const modalRef = useRef(null);
  const location = useLocation();
  const useCase = useUseCase();
  const [iteration, setIteration] = useState(() => loadIteration(useCase));

  const suggestions = useMemo(
    () =>
      EXAMPLE_PROMPTS[location.pathname] || [
        'Describe an action to automate on this page',
      ],
    [location.pathname]
  );

  useEffect(() => {
    const handleClickOutside = event => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setIsModalOpen(false);
      }
    };
    if (isModalOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isModalOpen]);

  useEffect(() => {
    saveIteration(useCase, iteration);
  }, [useCase, iteration]);

  // Refresh metadata preview when modal opens or route changes
  useEffect(() => {
    if (isModalOpen) {
      setMetadataPreview(extractPageMetadata());
    }
  }, [isModalOpen, location.pathname]);

  const handleToggleMetadata = () => {
    if (!showMetadata) {
      setMetadataPreview(extractPageMetadata());
    }
    setShowMetadata(prev => !prev);
  };

  const handleAskLLM = async e => {
    e.preventDefault();
    const promptText = promptInput.trim();
    if (!promptText) {
      toast.error('Please enter an instruction first.');
      return;
    }

    setIsLoading(true);
    setGeneratedCode('');
    setIsDemoMode(false);

    const metadata = extractPageMetadata();
    setMetadataPreview(metadata);

    try {
      const response = await generateScriptOllama(
        promptText,
        metadata,
        useCase,
        iteration
      );
      setGeneratedCode(response?.code || 'No valid code found!');
      setSavedMetricId(response?.metric_id || '');
      toast.success('Automation script generated!');
    } catch {
      const demoScript = buildDemoSeleniumScript(promptText, metadata);
      setGeneratedCode(demoScript);
      setIsDemoMode(true);
      toast('Backend offline - showing demo script from live DOM metadata.');
    } finally {
      setIteration(prev => prev + 1);
      setIsLoading(false);
    }
  };

  const runPythonOnBackend = async () => {
    if (isDemoMode) {
      toast('Connect the local FastAPI backend to execute scripts.');
      return;
    }
    try {
      const response = await runPythonCode(generatedCode, savedMetricId);
      toast.success(`Backend Selenium ran:\n${response.data.output}`);
    } catch (error) {
      const detail =
        error.response?.data?.detail ||
        error.response?.data?.output ||
        'Network error or backend unreachable.';
      toast.error(detail);
    }
  };

  return (
    <div data-ignore-metadata="true">
      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          type="button"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-red-400 to-rose-500 text-stone-950 shadow-xl shadow-red-400/25 hover:scale-105 hover:shadow-red-400/40 transition-all duration-200 cursor-pointer"
          aria-label="Open AI automation assistant"
          onClick={() => setIsModalOpen(prev => !prev)}
        >
          {isModalOpen ? (
            <FaTimes className="w-5 h-5" />
          ) : (
            <FaRobot className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Assistant Panel */}
      {isModalOpen && (
        <div
          ref={modalRef}
          className="fixed bottom-24 right-4 sm:right-6 w-[calc(100vw-2rem)] max-w-md max-h-[75vh] flex flex-col rounded-2xl shadow-2xl shadow-black/60 bg-[#120e10] border border-red-400/25 z-50 overflow-hidden"
          style={{
            animation: 'fadeInUp 0.25s ease-out forwards',
          }}
        >
          <style>
            {`
              @keyframes fadeInUp {
                from { opacity: 0; transform: translateY(12px) scale(0.97); }
                to { opacity: 1; transform: translateY(0) scale(1); }
              }
            `}
          </style>

          {/* Header */}
          <div className="px-5 py-4 bg-[#161113] border-b border-red-400/15 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-400/15 text-red-400">
                <FaRobot className="w-4 h-4" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-white leading-tight">
                  AI Automation Assistant
                </h3>
                <p className="text-[11px] text-stone-400">
                  Route: <span className="text-red-300">{location.pathname}</span>
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-stone-400 hover:bg-red-400/10 hover:text-white transition-colors cursor-pointer"
              aria-label="Close assistant"
            >
              <FaTimes className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5 scrollbar-hide">
            <form onSubmit={handleAskLLM} className="space-y-3">
              <label
                htmlFor="prompt-input"
                className="block text-xs font-semibold uppercase tracking-wider text-stone-400"
              >
                Natural Language Instruction
              </label>

              <textarea
                id="prompt-input"
                name="promptText"
                value={promptInput}
                onChange={e => setPromptInput(e.target.value)}
                disabled={isLoading}
                rows={3}
                placeholder="Describe what you want to automate on this page..."
                className="w-full rounded-xl border border-red-400/20 bg-[#0b0809] px-3.5 py-2.5 text-sm text-stone-100 placeholder-stone-500 focus:border-red-400 focus:outline-none focus:ring-1 focus:ring-red-400 resize-none disabled:opacity-60"
              />

              {/* Quick Example Chips */}
              <div className="flex flex-wrap gap-1.5">
                {suggestions.map(example => (
                  <button
                    key={example}
                    type="button"
                    onClick={() => setPromptInput(example)}
                    className="rounded-lg border border-red-400/20 bg-red-400/5 px-2.5 py-1 text-[11px] text-red-200/90 hover:bg-red-400/15 hover:border-red-400/40 transition-colors cursor-pointer text-left"
                  >
                    {example}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={handleToggleMetadata}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-300 hover:text-red-300 transition-colors cursor-pointer"
                >
                  <FaCode className="w-3.5 h-3.5 text-red-400" />
                  {showMetadata ? 'Hide' : 'Inspect'} DOM Metadata
                  {showMetadata ? (
                    <FaChevronUp className="w-3 h-3" />
                  ) : (
                    <FaChevronDown className="w-3 h-3" />
                  )}
                </button>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="inline-flex items-center gap-2 rounded-xl bg-red-400 hover:bg-red-300 px-4 py-2 text-xs font-semibold text-stone-950 transition-colors cursor-pointer disabled:opacity-60"
                >
                  {isLoading ? (
                    <>
                      <span className="loading loading-spinner loading-xs" />
                      Generating...
                    </>
                  ) : (
                    'Generate Script'
                  )}
                </button>
              </div>
            </form>

            {/* Collapsible Live Metadata Inspector */}
            {showMetadata && (
              <div className="rounded-xl border border-red-400/20 bg-[#0b0809] overflow-hidden">
                <div className="px-3 py-2 bg-[#161113] border-b border-red-400/15 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-red-300">
                    extractPageMetadata()
                  </span>
                  <span className="text-[11px] text-stone-400">
                    {metadataPreview?.fields?.length || 0} fields &middot;{' '}
                    {metadataPreview?.buttons?.length || 0} buttons
                  </span>
                </div>
                <pre className="p-3 text-[11px] font-mono text-stone-300 overflow-x-auto max-h-40">
                  {JSON.stringify(metadataPreview, null, 2)}
                </pre>
              </div>
            )}

            {/* Output */}
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-8 gap-2 text-stone-400">
                <span className="loading loading-spinner loading-md text-red-400" />
                <span className="text-xs">
                  Extracting DOM metadata &amp; generating script...
                </span>
              </div>
            ) : generatedCode ? (
              <div className="space-y-3">
                {isDemoMode && (
                  <div className="rounded-lg border border-red-400/25 bg-red-400/10 px-3 py-2 text-[11px] text-red-200 leading-relaxed">
                    <strong>Standalone Demo Mode:</strong> Local Ollama backend
                    is offline, so this sample Selenium script was built from
                    this page&apos;s live extracted DOM metadata.
                  </div>
                )}

                <CodeViewer codeText={generatedCode} />

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={runPythonOnBackend}
                    className="rounded-xl border border-red-400/30 bg-red-400/10 hover:bg-red-400/20 px-4 py-2 text-xs font-semibold text-red-300 transition-colors cursor-pointer"
                  >
                    {isDemoMode ? 'Backend Offline (Preview Only)' : 'Run Automation'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-red-400/15 bg-[#161113]/60 p-4 space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-red-400">
                  How It Works
                </h4>
                <ol className="list-decimal pl-4 space-y-1 text-xs text-stone-400 leading-relaxed">
                  <li>Enter a natural language instruction or pick an example</li>
                  <li>Inspect the live DOM metadata extracted from this page</li>
                  <li>Generate a Selenium script via local LLM or demo mode</li>
                </ol>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default InstructionForm;
