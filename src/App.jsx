import React, { useState, useMemo } from 'react';
import { 
  Lightbulb, Zap, BarChart3, Moon, Sun, ArrowLeft, Send, Plus, 
  ChevronDown, ChevronUp, Star, Zap as HardeningIcon, Shield, AlertTriangle
} from 'lucide-react';

// --- Theme and Data Constants ---

const MOCK_DATA = {
  unpatched: [
    { label: 'Windows', value: 45, color: 'text-orange-400' },
    { label: 'Linux', value: 30, color: 'text-green-500' },
    { label: 'Other OS', value: 25, color: 'text-amber-500' },
  ],
  socIncident: [
    { label: 'Firewall', value: 60, color: 'bg-green-500' },
    { label: 'Windows', value: 90, color: 'bg-red-500' },
    { label: 'O365', value: 75, color: 'bg-amber-500' },
  ],
  weakPoints: [
    { label: 'Patch', value: 30, color: 'text-orange-500' },
    { label: 'SOC', value: 20, color: 'text-red-500' },
    { label: 'VAPT', value: 50, color: 'text-green-500' },
  ],
  weakApps: [
    { section: 'HR Management', vulnerability: 5, soc: 10 },
    { section: 'CRM', vulnerability: 4, soc: 2 },
    { section: 'Websites', vulnerability: 10, soc: 3 },
  ],
};

const MOCK_MESSAGES = [
  {
    id: 1,
    sender: 'bot',
    text: 'Hello! How can I assist you with your cybersecurity needs today?',
    avatar: '🤖',
  },
  {
    id: 2,
    sender: 'user',
    text: 'Hi there, can you help me understand our current cybersecurity posture?',
    avatar: '👨',
  },
  {
    id: 3,
    sender: 'bot',
    text: 'Of course! I have a comprehensive overview of your cybersecurity framework. Would you like a summary or details on a specific area?',
    avatar: '🤖',
  },
  {
    id: 4,
    sender: 'user',
    text: 'Start with a summary, please.',
    avatar: '👨',
  },
  {
    id: 5,
    sender: 'bot',
    text: `Sure! Based on the latest assessments:\n• **Threat Protection:** 85% secure. Your systems have good protection against known threats.\n• **Access Control:** 75% secure. There are some areas of improvement in user access control.\n• **Data Protection:** 90% secure. Data encryption and backup procedures are well in place.\n• **Incident Response:** 75% secure. There are gaps in your incident response plan. Would you like detailed feedback on any specific area?`,
    avatar: '🤖',
  },
];

const ASSESSMENT_CATEGORIES = [
  { name: 'Human Layer', status: 'Vulnerability', desc: "Pinocchio.AI is not your average cybersecurity firm..." },
  { name: 'Perimeter Security', status: 'Vulnerability', desc: "Details about Perimeter Security findings..." },
  { name: 'Network Security', status: 'SOC', desc: "Details about Network Security findings..." },
  { name: 'Endpoint Security', status: 'SOC', desc: "Details about Endpoint Security findings..." },
  { name: 'Application Security', status: 'Hardening', desc: "Details about Application Security findings..." },
];

// --- Utility Components (Chart Mocks) ---

const DonutChartMock = ({ sizeClasses, innerClasses }) => {
  return (
    <div className={`relative ${sizeClasses} mx-auto flex items-center justify-center`}>
      {/* Outer mock pie chart structure (using a simplified conic-gradient mock) */}
      <div className="absolute w-full h-full rounded-full overflow-hidden">
        <div className="absolute inset-0" 
             style={{ 
               background: `conic-gradient(
                  #facc15 0deg 162deg, 
                  #10b981 162deg 310deg, 
                  #f97316 310deg 360deg
               )` 
             }}>
        </div>
      </div>
      
      {/* Inner circle to make it a donut chart */}
      <div className={`absolute rounded-full shadow-inner ${innerClasses}`}></div>
    </div>
  );
};


const ChartCard = ({ title, children, legendData, themeClasses }) => (
  <div className={`
    p-4 md:p-6
    rounded-xl
    shadow-2xl 
    border 
    transition-all duration-300
    flex flex-col
    ${themeClasses.bgCard}
    ${themeClasses.borderCard}
    ${themeClasses.textPrimary}
    ${themeClasses.shadowCard}
    // ADDED HOVER EFFECT: Lift and highlight border
    transform hover:scale-[1.01] 
    hover:border-purple-500 
    hover:shadow-2xl
  `}>
    <h3 className="text-lg font-semibold mb-4 text-white/90">{title}</h3>
    {/* CHANGED: Switched justify-between to justify-around for better centered visual balance */}
    <div className="flex-grow flex flex-col md:flex-row items-center justify-around">
      <div className="flex-shrink-0 w-full md:w-1/2 flex items-center justify-center mb-4 md:mb-0">
        {children}
      </div>
      <div className="w-full md:w-1/2 space-y-2">
        {legendData.map((item, index) => (
          <div key={index} className={`flex items-center text-sm ${themeClasses.textSecondary}`}>
            <span className={`w-3 h-3 rounded-full mr-2 ${item.color.replace('text-', 'bg-')}`}></span>
            {item.label}
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Specific Chart Implementations (Mocks)

const UnpatchedAssetsChart = ({ themeClasses }) => (
  <ChartCard title="Unpatched Assets since 30 Days" legendData={MOCK_DATA.unpatched} themeClasses={themeClasses}>
    <DonutChartMock
      sizeClasses="w-32 h-32 md:w-40 md:h-40"
      innerClasses={`w-16 h-16 md:w-20 md:h-20 ${themeClasses.bgCard}`}
    />
  </ChartCard>
);

const UnresolvedIncidentChart = ({ themeClasses }) => (
  <ChartCard title="Unresolved Critical SOC Incident" legendData={[]} themeClasses={themeClasses}>
    <div className="flex items-end h-40 md:h-52 w-full space-x-4 p-4">
      {MOCK_DATA.socIncident.map((item) => (
        <div key={item.label} className="flex flex-col justify-end items-center h-full flex-1">
          {/* Mock Bar */}
          <div
            className={`w-full rounded-t-lg transition-all duration-500 ${item.color}`}
            style={{ height: `${item.value}%`, minHeight: '10px' }}
          ></div>
          <span className={`text-xs mt-1 ${themeClasses.textSecondary}`}>{item.label}</span>
        </div>
      ))}
    </div>
  </ChartCard>
);

const WeakPointsChart = ({ themeClasses }) => (
  <ChartCard title="Weak Points (EMP & Machines)" legendData={MOCK_DATA.weakPoints} themeClasses={themeClasses}>
    <DonutChartMock
      sizeClasses="w-32 h-32 md:w-40 md:h-40"
      innerClasses={`w-20 h-20 md:w-24 md:h-24 ${themeClasses.bgCard}`}
    />
  </ChartCard>
);

const WeakAppsChart = ({ themeClasses }) => (
  <ChartCard
    title="Weak (Apps & Softwares)"
    legendData={[
      { label: 'Vulnerability', color: 'text-green-500' },
      { label: 'SOC', color: 'text-red-500' },
    ]}
    themeClasses={themeClasses}
  >
    <div className="flex items-end h-40 md:h-52 w-full space-x-6 p-4">
      {MOCK_DATA.weakApps.map((item) => (
        <div key={item.section} className="flex flex-col justify-end items-center h-full flex-1 min-w-0">
          
          <div className="flex w-full items-end justify-center h-4/5 mb-2">
            {/* Vulnerability Bar */}
            <div className={`
              w-1/3 rounded-t-sm bg-green-500/80 transition-all duration-500 relative
            `} style={{ height: `${item.vulnerability * 8}%` }}>
              <span className={`absolute -top-4 text-xs font-bold w-full text-center ${themeClasses.textPrimary}`}>
                {item.vulnerability}
              </span>
            </div>

            {/* SOC Bar */}
            <div className={`
              w-1/3 rounded-t-sm bg-red-500/80 transition-all duration-500 relative
            `} style={{ height: `${item.soc * 8}%` }}>
              <span className={`absolute -top-4 text-xs font-bold w-full text-center ${themeClasses.textPrimary}`}>
                {item.soc}
              </span>
            </div>
          </div>
          
          <span className={`text-xs text-center mt-auto font-medium whitespace-nowrap overflow-hidden text-ellipsis ${themeClasses.textSecondary}`}>
            {item.section}
          </span>
          <div className={`flex w-full justify-around text-xs mt-1 ${themeClasses.textSecondary}/50`}>
            <span className="w-1/3 text-center">Vuln.</span>
            <span className="w-1/3 text-center">SOC</span>
          </div>
        </div>
      ))}
    </div>
  </ChartCard>
);

// --- Chat View Component ---

const ChatView = ({ themeClasses, onViewChange }) => {
  const Message = ({ message }) => {
    const isBot = message.sender === 'bot';
    const bubbleClass = isBot 
      ? `rounded-br-xl ${themeClasses.bgChatBot} ${isBot ? 'text-white' : themeClasses.textPrimary}`
      : `rounded-tl-xl ${themeClasses.bgChatUser} ${isBot ? 'text-white' : themeClasses.textPrimary}`;

    const alignment = isBot ? 'justify-start' : 'justify-end';
    const margin = isBot ? 'mr-auto' : 'ml-auto';
    const avatar = isBot ? '🤖' : '👨';

    return (
      <div className={`flex ${alignment} mb-6 max-w-2xl w-full`}>
        {isBot && <div className="text-2xl mr-3">{avatar}</div>}
        
        <div className={`
          p-4 shadow-lg
          max-w-[80%] sm:max-w-[75%]
          rounded-xl
          ${bubbleClass}
          ${margin}
        `}>
          {/* Apply markdown styling for the bullet points in the bot message */}
          <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: message.text.replace(/\n/g, '<br/>').replace(/\*(.*?)\*/g, '<strong>$1</strong>') }} />
        </div>
        
        {!isBot && <div className="text-2xl ml-3">{avatar}</div>}
      </div>
    );
  };

  return (
    <div className={`
      relative h-[calc(100vh-140px)] p-4 sm:p-6 rounded-xl
      ${themeClasses.bgCard}
      ${themeClasses.borderCard.replace('/50', '')} border
      shadow-2xl shadow-purple-900/40
    `}>
      {/* Back Button and Header */}
      <div className={`flex items-center justify-between pb-4 mb-4 border-b ${themeClasses.borderCard.replace('border-', 'border-').replace('/50', '')}`}>
        <button
          onClick={() => onViewChange('dashboard')}
          className={`flex items-center text-sm font-medium p-2 rounded-lg transition duration-150 ${themeClasses.neon} hover:bg-purple-600/20`}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          <span className="hidden sm:inline">Back to Dashboard</span>
        </button>
        <h3 className={`text-lg font-semibold ${themeClasses.textPrimary}`}>CyberKarma GPT</h3>
      </div>

      {/* Message Area */}
      <div className="h-[calc(100%-120px)] overflow-y-auto space-y-4">
        {MOCK_MESSAGES.map((msg) => (
          <Message key={msg.id} message={msg} />
        ))}
      </div>

      {/* Input Area */}
      <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-center p-2 rounded-full shadow-xl bg-gray-50 dark:bg-gray-700">
        <button className={`p-2 rounded-full text-white ${themeClasses.btnPrimary} mr-2 sm:mr-3`}>
          <Plus className="w-5 h-5" />
        </button>
        <input
          type="text"
          placeholder="Type Response..."
          className={`flex-grow border-none focus:ring-0 ${themeClasses.bgCard} ${themeClasses.textPrimary} placeholder-gray-400 p-2 focus:outline-none bg-transparent text-sm`}
        />
        <button className={`flex items-center px-4 py-2 sm:px-6 sm:py-3 rounded-full text-white ${themeClasses.btnPrimary} ml-2 sm:ml-3 text-sm`}>
          Send
        </button>
      </div>
    </div>
  );
};

// --- Assessment View Component (New Component) ---

const StatusTag = ({ type }) => {
  let icon, color, text;
  
  if (type === 'Vulnerability') {
    icon = <AlertTriangle className="w-3 h-3 fill-red-500 text-red-500 mr-1" />;
    color = 'bg-red-500/10 text-red-500';
    text = 'Vulnerability';
  } else if (type === 'SOC') {
    icon = <Shield className="w-3 h-3 fill-orange-500 text-orange-500 mr-1" />;
    color = 'bg-orange-500/10 text-orange-500';
    text = 'SOC';
  } else if (type === 'Hardening') {
    icon = <HardeningIcon className="w-3 h-3 fill-purple-500 text-purple-500 mr-1" />;
    color = 'bg-purple-500/10 text-purple-500';
    text = 'Hardening';
  } else {
    icon = <Shield className="w-3 h-3 fill-green-500 text-green-500 mr-1" />;
    color = 'bg-green-500/10 text-green-500';
    text = 'Vulnerability'; // Defaulting to green vulnerability for good status example
  }

  return (
    <div className={`flex items-center text-xs font-semibold px-2 py-1 rounded-full mr-2 ${color}`}>
      {icon}
      <span className="whitespace-nowrap">{text}</span>
    </div>
  );
};

const AssessmentAccordion = ({ category, themeClasses, isOpen, toggleAccordion }) => {
  // Determine if this is the special case for the green vulnerability tag
  const isGreenVulnerability = category.name === 'Application Security';
  const tagType = isGreenVulnerability ? 'GreenVulnerability' : category.status;

  return (
    <div className={`mb-3 rounded-xl border transition-all duration-300 ${themeClasses.borderCard}`}>
      {/* Header (Accordion Button) */}
      <button 
        className={`flex flex-col sm:flex-row justify-between items-start sm:items-center w-full p-4 md:p-6 text-left rounded-xl transition-colors duration-200 
          ${themeClasses.bgCard} hover:${themeClasses.bgCard.replace('bg-', 'bg-purple-900/')} 
          ${isOpen ? 'rounded-b-none' : ''}
        `}
        onClick={() => toggleAccordion(category.name)}
      >
        <div className={`text-lg font-semibold ${themeClasses.textPrimary} mb-2 sm:mb-0`}>{category.name}</div>
        <div className="flex items-center">
          <StatusTag type={tagType} />
          <div className={`${themeClasses.neon} ml-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
            <ChevronDown className="w-6 h-6" />
          </div>
        </div>
      </button>

      {/* Content (Accordion Body) */}
      <div 
        className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
        style={{ transitionProperty: 'max-height, opacity' }}
      >
        <div className={`p-4 md:p-6 border-t ${themeClasses.borderCard}`}>
          {/* Top 5 / Enabler Buttons */}
          <div className="flex space-x-3 mb-4">
            <span className={`flex items-center px-3 py-1 text-xs rounded-full ${themeClasses.btnPrimary} text-white`}>
              <Star className="w-3 h-3 mr-1" /> Top 5
            </span>
            <span className={`flex items-center px-3 py-1 text-xs rounded-full border ${themeClasses.textSecondary} ${themeClasses.borderCard}`}>
              Enabler
            </span>
          </div>
          {/* Mock Description Text */}
          <p className={`${themeClasses.textSecondary} text-sm leading-relaxed`}>
            {category.desc}
          </p>
          {/* Filters (Matching the screenshot) - Only visible when open */}
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-dashed opacity-50">
            <StatusTag type="Vulnerability" />
            <StatusTag type="SOC" />
            <StatusTag type="Hardening" />
          </div>
        </div>
      </div>
    </div>
  );
};


const AssessmentView = ({ themeClasses, onViewChange }) => { // Added onViewChange prop
  const [openCategory, setOpenCategory] = useState('Human Layer');

  const toggleAccordion = (name) => {
    setOpenCategory(openCategory === name ? null : name);
  };

  return (
    <div className="p-0 sm:p-4 md:p-8">
      {/* --- Header Row with Back Button and Metrics --- */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <button
          onClick={() => onViewChange('dashboard')}
          className={`flex items-center text-sm font-medium px-3 py-1 rounded-lg transition duration-150 ${themeClasses.neon} hover:bg-purple-600/20`}
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          <span className="whitespace-nowrap">Back to Dashboard</span>
        </button>

        {/* Metrics Header Row (Responsive stacking) */}
        <div className="flex space-x-4 mt-4 sm:mt-0 justify-end w-full sm:w-auto">
          {[
            { label: 'Correct', percent: '65%', color: 'text-green-500' },
            { label: 'Incorrect', percent: '20%', color: 'text-red-500' },
            { label: 'Don\'t Know', percent: '15%', color: 'text-purple-500' },
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center">
              <span className={`text-lg sm:text-xl font-bold ${item.color}`}>{item.percent}</span>
              <span className={`text-xs sm:text-sm ${themeClasses.textSecondary} whitespace-nowrap`}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>


      {/* Filter Row (Responsive stacking and spacing) */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 space-y-4 sm:space-y-0">
        <button className={`px-4 py-2 text-sm rounded-full ${themeClasses.btnPrimary} text-white`}>
          All Questions
        </button>
        <div className="flex flex-wrap gap-2">
          <StatusTag type="Vulnerability" />
          <StatusTag type="SOC" />
          <StatusTag type="Hardening" />
        </div>
      </div>

      {/* Accordion List */}
      <div className="space-y-3 sm:space-y-4">
        {ASSESSMENT_CATEGORIES.map((category) => (
          <AssessmentAccordion
            key={category.name}
            category={category}
            themeClasses={themeClasses}
            isOpen={openCategory === category.name}
            toggleAccordion={toggleAccordion}
          />
        ))}
      </div>
    </div>
  );
};

// --- Main Application Component ---

const DashboardView = ({ themeClasses }) => (
  // Chart grid now uses 1 column on small screens and 2 on large screens
  <main className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
    <UnpatchedAssetsChart themeClasses={themeClasses} />
    <UnresolvedIncidentChart themeClasses={themeClasses} />
    <WeakPointsChart themeClasses={themeClasses} />
    <WeakAppsChart themeClasses={themeClasses} />
  </main>
);

const App = () => {
  // --- CHANGE MADE HERE: Set default view to 'dashboard' ---
  const [view, setView] = useState('dashboard'); // Defaulting to the dashboard view
  const [theme, setTheme] = useState('dark');   // 'dark' or 'light'

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  // Define theme classes based on state
  const themeClasses = useMemo(() => {
    if (theme === 'light') {
      return {
        bgPrimary: 'bg-gray-100',
        bgCard: 'bg-white',
        bgChatBot: 'bg-indigo-100',
        bgChatUser: 'bg-blue-200',
        textPrimary: 'text-gray-900',
        textSecondary: 'text-gray-600',
        borderCard: 'border-gray-300',
        btnPrimary: 'bg-indigo-500 hover:bg-indigo-600',
        neon: 'text-indigo-600',
        shadowCard: 'shadow-gray-300/50',
      };
    }
    // Dark Theme (Original)
    return {
      bgPrimary: 'bg-dark-bg', // Assuming dark-bg is defined in config
      bgCard: 'bg-card-bg',    // Assuming card-bg
      bgChatBot: 'bg-purple-800/50',
      bgChatUser: 'bg-indigo-600/70',
      textPrimary: 'text-white',
      textSecondary: 'text-white/70',
      borderCard: 'border-card-border/50', // Assuming card-border
      btnPrimary: 'bg-purple-600 hover:bg-purple-700',
      neon: 'text-neon-purple', // Assuming neon-purple
      shadowCard: 'shadow-purple-900/40',
    };
  }, [theme]);


  const renderView = () => {
    switch (view) {
      case 'dashboard':
        return <DashboardView themeClasses={themeClasses} />;
      case 'chat':
        return <ChatView themeClasses={themeClasses} onViewChange={setView} />;
      case 'assessment':
        // Pass setView function down to AssessmentView
        return <AssessmentView themeClasses={themeClasses} onViewChange={setView} />;
      default:
        return <DashboardView themeClasses={themeClasses} />;
    }
  };

  return (
    <div className={`min-h-screen p-4 md:p-8 font-inter transition-colors duration-300 ${themeClasses.bgPrimary} ${themeClasses.textPrimary}`}>
      <div className="max-w-7xl mx-auto">
        
        {/* Header/Title/Theme Toggle (Made responsive by wrapping and stacking on small screens) */}
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 space-y-4 sm:space-y-0">
          {/* Knowledge Assessment Button (Now switches to assessment page) */}
          <button
            onClick={() => setView('assessment')}
            className={`flex items-center px-4 py-2 text-sm font-medium border rounded-full transition duration-150 transform hover:scale-[1.05] w-full sm:w-auto
              ${themeClasses.textPrimary} ${view === 'assessment' ? themeClasses.btnPrimary : themeClasses.borderCard.replace('/50', '') + ' border hover:opacity-70'}
            `}
          >
            <Lightbulb className={`w-4 h-4 mr-2 ${view !== 'assessment' ? themeClasses.neon : 'text-white'}`} />
            <span className="whitespace-nowrap">Knowledge Assessment Results</span>
            <ChevronDown className="w-4 h-4 ml-2" />
          </button>

          <div className="flex space-x-3 items-center w-full sm:w-auto justify-between sm:justify-start">
            {/* Navigation Buttons (Visible regardless of current view for easy switching) */}
            {true && (
              <div className="flex space-x-3">
                <button className={`flex items-center px-3 py-2 text-sm font-medium text-white rounded-full shadow-lg ${themeClasses.btnPrimary} transition duration-150 transform hover:scale-[1.05]`}
                        onClick={() => setView('dashboard')}
                >
                  <BarChart3 className="w-4 h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Summary</span>
                  <span className="sm:hidden">Dash</span>
                </button>
                <button className={`flex items-center px-3 py-2 text-sm font-medium border rounded-full transition duration-150 transform hover:scale-[1.05]
                  ${themeClasses.neon} ${theme === 'dark' ? 'border-neon-purple hover:bg-neon-purple/20' : 'border-indigo-600 hover:bg-indigo-600/10'}`}
                  onClick={() => setView('chat')}
                >
                  <Zap className="w-4 h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">CyberKarma GPT</span>
                  <span className="sm:hidden">GPT</span>
                </button>
              </div>
            )}

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition duration-150 ${themeClasses.textPrimary} ${theme === 'dark' ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            >
              {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-300" /> : <Moon className="w-5 h-5 text-gray-700" />}
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        {renderView()}
        
        {/* Footer for extra space */}
        <footer className={`mt-12 text-center text-xs ${themeClasses.textSecondary}/50`}>
          Dashboard Created with React and tailwind CSS
        </footer>
      </div>
    </div>
  );
};

export default App;
