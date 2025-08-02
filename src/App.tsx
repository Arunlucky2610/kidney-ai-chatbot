import React, { useState, useEffect } from 'react';
import { Mic, Send, MicOff } from 'lucide-react';
import { kidneyData } from './data/kidneyData';
import { basicConversation } from './data/conversationData';
import ChatMessage from './components/ChatMessage';

interface ChatMessage {
  text: string;
  isUser: boolean;
}

function App() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    // Load messages from localStorage on initial render
    const savedMessages = localStorage.getItem('chatHistory');
    return savedMessages ? JSON.parse(savedMessages) : [];
  });
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState<any>(null);

  // Save messages to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('chatHistory', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window) {
      const recognition = new (window as any).webkitSpeechRecognition();
      recognition.continuous = false;
      recognition.lang = 'te-IN';
      
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      setRecognition(recognition);
    }
  }, []);

  const speakResponse = (text: string) => {
    // Cancel any ongoing speech
    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'te-IN';
    utterance.rate = 0.9;
    utterance.pitch = 1.1;
    utterance.volume = 1.0;

    const voices = speechSynthesis.getVoices();
    const teluguVoice = voices.find(voice => 
      voice.lang.includes('te') && voice.name.toLowerCase().includes('female')
    );
    if (teluguVoice) {
      utterance.voice = teluguVoice;
    }

    utterance.onerror = (event) => {
      console.error('Speech synthesis error:', event);
    };

    utterance.onend = () => {
      console.log('Finished speaking');
    };

    speechSynthesis.speak(utterance);
  };

  const getBasicResponse = (input: string): string | null => {
    const lowercaseInput = input.toLowerCase();
    
    for (const [_, data] of Object.entries(basicConversation)) {
      if (data.triggers.some(trigger => 
        lowercaseInput.includes(trigger.toLowerCase())
      )) {
        return data.responses[Math.floor(Math.random() * data.responses.length)];
      }
    }
    return null;
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      text: input,
      isUser: true
    };

    setMessages(prev => [...prev, userMessage]);

    let response = getBasicResponse(input);

    if (!response) {
      response = "క్షమించండి, నాకు అర్థం కాలేదు. దయచేసి మరొక ప్రశ్న అడగండి.";
      
      Object.entries(kidneyData).forEach(([key, data]) => {
        if (input.toLowerCase().includes(key.toLowerCase())) {
          response = `${data.problem} గురించి సమాచారం:\n\nలక్షణాలు:\n${data.symptoms.join('\n')}\n\nజాగ్రత్తలు:\n${data.precautions.join('\n')}`;
        }
      });
    }

    const botMessage: ChatMessage = {
      text: response,
      isUser: false
    };

    setMessages(prev => [...prev, botMessage]);
    setInput('');
    speakResponse(response);
  };

  const toggleListening = () => {
    if (isListening) {
      recognition?.stop();
    } else {
      recognition?.start();
    }
    setIsListening(!isListening);
  };

  // Add clear history function
  const clearHistory = () => {
    setMessages([]);
    localStorage.removeItem('chatHistory');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-md p-4">
        <div className="container mx-auto flex items-center justify-center gap-4">
          <img 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYEeEEYUzQfAIJAawrcGceLQEauptZBzNItA&s"
            alt="CMR Technical Campus Logo" 
            className="h-16 w-auto"
          />
          <h1 className="text-2xl font-bold text-gray-800">
            CMR TECHNICAL CAMPUS - కిడ్నీ డైట్ AI చాట్‌బాట్
          </h1>
        </div>
      </header>
      <div className="container mx-auto p-4 max-w-3xl">
        <div className="bg-white rounded-lg shadow-lg h-[600px] flex flex-col">
          <div className="flex justify-end p-2">
            <button
              onClick={clearHistory}
              className="text-sm text-gray-500 hover:text-red-500"
            >
              చరిత్ర తొలగించు
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            {messages.map((message, index) => (
              <ChatMessage
                key={index}
                message={message.text}
                isUser={message.isUser}
              />
            ))}
          </div>

          <div className="border-t p-4">
            <div className="flex items-center gap-2">
              <button
                onClick={toggleListening}
                className={`p-2 rounded-full ${
                  isListening ? 'bg-red-500' : 'bg-gray-200'
                }`}
              >
                {isListening ? (
                  <MicOff className="w-6 h-6 text-white" />
                ) : (
                  <Mic className="w-6 h-6 text-gray-600" />
                )}
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="ఇక్కడ టైప్ చేయండి..."
                className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              />
              <button
                onClick={handleSend}
                className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600"
              >
                <Send className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;