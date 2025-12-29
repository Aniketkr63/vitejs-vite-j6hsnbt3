import React, { useState, useEffect } from 'react';
import { Search, MessageSquare, Package, CreditCard, Calendar, Hammer, User, Truck, X, Send, ChevronRight } from 'lucide-react';

// --- Types ---
interface Message {
  id: number;
  text: string;
  sender: 'bot' | 'user';
}

const CityFurnishContact = () => {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Hi Rahul! I'm your CityBot. How can I help you today?", sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState("");

  const categories = [
    { icon: <Package size={24}/>, title: "Order & Delivery", desc: "Track, reschedule or cancel" },
    { icon: <CreditCard size={24}/>, title: "Payments & Refunds", desc: "Invoices and refund status" },
    { icon: <Calendar size={24}/>, title: "Rental Extension", desc: "Keep your furniture longer" },
    { icon: <Hammer size={24}/>, title: "Damage & Maintenance", desc: "Report issues or repairs" },
    { icon: <User size={24}/>, title: "Account & Subscription", desc: "KYC and profile updates" },
    { icon: <Truck size={24}/>, title: "Moving / Relocation", desc: "Moving to a new house?" },
  ];

  // Chat Logic
  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;
    const newUserMsg: Message = { id: Date.now(), text, sender: 'user' };
    setMessages(prev => [...prev, newUserMsg]);
    setInputValue("");

    // Simulated Bot Response
    setTimeout(() => {
      const botReply: Message = { 
        id: Date.now() + 1, 
        text: `I've noted your request regarding "${text}". Let me fetch those details for you...`, 
        sender: 'bot' 
      };
      setMessages(prev => [...prev, botReply]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] font-sans text-slate-800">
      {/* Navigation */}
      <nav className="bg-white border-b px-6 py-4 flex justify-between items-center sticky top-0 z-40">
        <div className="text-[#F26522] font-extrabold text-2xl tracking-tighter">CITYFURNISH</div>
        <div className="hidden md:flex gap-8 text-sm font-semibold text-gray-600">
          <span className="hover:text-[#F26522] cursor-pointer">Furniture</span>
          <span className="hover:text-[#F26522] cursor-pointer">Appliances</span>
          <span className="bg-[#F26522] text-white px-4 py-1 rounded-full text-xs">Offers</span>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="max-w-4xl mx-auto pt-16 pb-12 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">How can we help, <span className="text-[#F26522]">Rahul?</span></h1>
        <p className="text-gray-500 text-lg mb-10">Instant support for your rental lifestyle.</p>
        
        {/* Deflection Search Bar */}
        <div className="relative max-w-2xl mx-auto group">
          <div className="absolute inset-0 bg-orange-200 blur-xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
          <div className="relative flex items-center bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-100">
            <Search className="ml-6 text-gray-400" size={24} />
            <input 
              type="text" 
              placeholder="Search e.g. 'refund status' or 'damage policy'"
              className="w-full py-6 px-4 text-lg focus:outline-none"
            />
            <button className="mr-3 bg-[#F26522] text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-600 transition-all">
              Search
            </button>
          </div>
        </div>
      </header>

      {/* Category Grid */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                {cat.icon}
              </div>
              <div className="bg-orange-50 text-[#F26522] w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#F26522] group-hover:text-white transition-colors">
                {cat.icon}
              </div>
              <h3 className="font-bold text-xl mb-2">{cat.title}</h3>
              <p className="text-gray-500 mb-4">{cat.desc}</p>
              <div className="flex items-center text-[#F26522] font-bold text-sm">
                Explore <ChevronRight size={16} className="ml-1" />
              </div>
            </div>
          ))}
        </div>

        {/* Escalation Section (Visible but De-emphasized) */}
        <div className="mt-24 text-center pb-20">
          <p className="text-gray-400 font-medium mb-6 uppercase tracking-widest text-xs">Still need to talk?</p>
          <div className="flex flex-wrap justify-center gap-10 opacity-50 hover:opacity-100 transition-opacity">
             <div className="flex items-center gap-2 cursor-pointer border-b border-transparent hover:border-gray-800">
                <span className="font-bold">support@cityfurnish.com</span>
             </div>
             <div className="flex items-center gap-2 cursor-pointer border-b border-transparent hover:border-gray-800">
                <span className="font-bold">1800-123-4567</span>
             </div>
          </div>
        </div>
      </main>

      {/* Floating Chatbot Widget */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end">
        {chatOpen && (
          <div className="w-[380px] h-[550px] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.2)] rounded-[2rem] mb-6 flex flex-col border border-gray-100 overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="bg-[#F26522] p-6 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                   <MessageSquare size={20} />
                </div>
                <div>
                  <h4 className="font-bold">CityBot</h4>
                  <p className="text-[10px] uppercase tracking-widest opacity-80">Always active</p>
                </div>
              </div>
              <X className="cursor-pointer hover:rotate-90 transition-transform" onClick={() => setChatOpen(false)} />
            </div>
            
            <div className="flex-1 p-6 bg-gray-50 space-y-4 overflow-y-auto">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm ${
                    msg.sender === 'user' 
                    ? 'bg-[#F26522] text-white rounded-tr-none' 
                    : 'bg-white shadow-sm text-gray-700 rounded-tl-none border border-gray-100'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              
              {/* Quick Action Chips */}
              <div className="flex flex-wrap gap-2 pt-2">
                {['Track Order', 'Report Damage', 'Extend Rental'].map(chip => (
                  <button 
                    key={chip} 
                    onClick={() => handleSendMessage(chip)}
                    className="text-xs bg-white border border-orange-100 text-[#F26522] px-4 py-2 rounded-full font-bold hover:bg-orange-500 hover:text-white transition-all shadow-sm"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 bg-white border-t flex gap-2">
              <input 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
                placeholder="Ask me anything..." 
                className="flex-1 bg-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 transition-all" 
              />
              <button 
                onClick={() => handleSendMessage(inputValue)}
                className="bg-[#F26522] p-3 rounded-xl text-white hover:scale-105 transition-transform"
              >
                <Send size={20}/>
              </button>
            </div>
          </div>
        )}
        
        <button 
          onClick={() => setChatOpen(!chatOpen)}
          className="bg-[#F26522] w-20 h-20 rounded-3xl shadow-[0_10px_30px_rgba(242,101,34,0.4)] flex items-center justify-center text-white hover:scale-110 active:scale-95 transition-all duration-300 relative group"
        >
          {chatOpen ? <X size={32} /> : <MessageSquare size={32} />}
          {!chatOpen && (
            <span className="absolute -top-2 -right-2 bg-green-500 w-6 h-6 rounded-full border-4 border-white animate-bounce"></span>
          )}
        </button>
      </div>
    </div>
  );
};

export default CityFurnishContact;