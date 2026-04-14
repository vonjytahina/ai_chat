'use client'; // Indique que ce composant s'exécute côté client (interactif)

import MessageBubble from '@/components/MessageBubble';
import Sidebar from '@/components/Sidebar';
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { UserButton, useUser } from '@clerk/nextjs'; // Gestion de l'utilisateur avec Clerk
import axios from 'axios'; // Pour faire des requêtes HTTP (appeler l'IA)
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { FaShareAlt } from 'react-icons/fa';
import { IoAdd, IoMenu, IoSearch } from 'react-icons/io5';

export default function ChatPage() {
  // 1. GESTION DE LA CONNEXION
  const { isSignedIn, isLoaded } = useUser();
  const router = useRouter();

  // Si l'utilisateur n'est pas connecté, on le renvoie à l'accueil
  useEffect(() => {
    if (!isSignedIn && isLoaded) {
      router.push('/');
    }
  }, [isSignedIn, isLoaded, router]);

  // 2. ÉTATS ET RÉFÉRENCES
  const endRef = useRef<HTMLDivElement>(null); // Référence pour le bas de la page
  const [messages, setMessages] = useState<{ sender: "user" | "ai"; text: string }[]>([]); // Liste des messages
  const [input, setInput] = useState(""); // Ce que l'utilisateur tape
  const [loading, setLoading] = useState(false); // Est-ce que l'IA est en train de répondre ?

  // Scroll automatique vers le bas dès qu'un message est ajouté
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // 3. FONCTION D'ENVOI DU MESSAGE
  const sendMessage = async () => {
    if (!input.trim()) return; // N'envoie rien si le texte est vide

    const newMessage: { sender: "user" | "ai", text: string } = { sender: "user", text: input };
    
    // On ajoute le message de l'utilisateur à l'écran immédiatement
    setMessages((prev) => [...prev, newMessage]);
    setInput(""); // On vide le champ de texte
    setLoading(true); // On lance l'animation "Thinking..."

    try {
      // Appel à OpenRouter (qui permet d'utiliser GPT-3.5, Claude, etc.)
      const response = await axios.post("https://openrouter.ai/api/v1/chat/completions", {
        model: "openai/gpt-3.5-turbo",
        messages: [
          // On envoie tout l'historique pour que l'IA ait du contexte
          ...messages.map((msg) => ({ 
            role: msg.sender === "user" ? "user" : "assistant", 
            content: msg.text 
          })), 
          { role: "user", content: input }
        ],
      }, {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.NEXT_PUBLIC_OPENROUTER_API_KEY}`
        }
      });

      const aiReply = response.data.choices[0].message.content;
      // On ajoute la réponse de l'IA à la liste
      setMessages((prev) => [...prev, { sender: "ai", text: aiReply }]);
    } 
    catch (error) {
      console.error("OpenRouter API Error:", error);
      setMessages((prev) => [...prev, { sender: "ai", text: "Désolé, une erreur est survenue." }]);
    } 
    finally {
      setLoading(false); // On arrête l'animation de chargement
    }
  };

  // 4. ÉCRAN DE CHARGEMENT (si Clerk n'a pas encore vérifié l'identité)
  if (!isLoaded || !isSignedIn) {
    return (
      <div className="flex items-center justify-center h-screen text-white">
        Loading...
      </div>
    );
  }

  // 5. RENDU DE L'INTERFACE (UI)
  return (
    <div className="flex min-h-screen bg-gray-900 overflow-hidden">
      {/* SIDEBAR : Visible uniquement sur ordinateur (md:flex) */}
      <aside className='hidden md:flex fixed top-0 left-0 h-screen z-40'>
        <Sidebar />
      </aside>

      <div className='flex flex-col flex-1 md:ml-64'>
        {/* HEADER : Menu mobile, Titre et Bouton Profil */}
        <div className='flex items-center justify-between px-4 py-3 text-white'>
          <div className='md:hidden'> {/* Menu qui s'ouvre sur mobile */}
            <Sheet>
              <SheetTrigger asChild>
                <IoMenu size={22} className='cursor-pointer' />
              </SheetTrigger>
              <SheetContent side="left" className="p-0 bg-[#0b1733] w-64 text-white border-none">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <Sidebar />
              </SheetContent>
            </Sheet>
          </div>
          <span className='text-xl font-bold'>AI Chat</span>
          <div className="flex items-center gap-4">
            <button className='p-2 hover:bg-white/10 rounded-full'><FaShareAlt size={18} /></button>
            <UserButton /> {/* Le bouton de profil de Clerk */}
          </div>
        </div>

        {/* ZONE DES MESSAGES */}
        <div className='flex-1 md:w-[80%] w-full mx-auto overflow-y-auto p-4 md:px-8'>
          {messages.map((msg, index) => (
            <MessageBubble key={index} sender={msg.sender} text={msg.text} />
          ))}
          {/* Si loading est vrai, on affiche une bulle "Thinking..." */}
          {loading && <MessageBubble sender="ai" text="Thinking..." />}
          <div ref={endRef} /> {/* Point de repère pour le scroll auto */}
        </div>

        {/* ZONE DE SAISIE (Input) */}
        <div className='p-4 md:px-8 md:w-[80%] w-full mx-auto'>
          <div className='rounded-[2em] px-3 py-2 bg-gradient-to-r from-[#19284b54] to-[#0b173396] border border-white/10 backdrop-blur-lg shadow-lg flex flex-col gap-3'>
            <div className='flex items-center p-2'>
              <IoAdd size={22} className='text-white/80 mr-3' />
              {/* Note: Il manque ici la balise <input /> dans ton code pour que l'utilisateur puisse taper ! */}
              <input type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e)=> { if (e.key === "Enter") sendMessage(); }} // Envoie le message quand on appuie sur "Entrée"
                placeholder="Ask anything..."
                className="flex-1 bg-transparent text-white placeholder:text-white/60 focus:outline-none"
              />
            </div>
            <div className='flex gap-2 ml-3'>
                <button onClick={sendMessage} className='flex text-white items-center cursor-pointer gap-1 px-6 py-1.5 rounded-full bg-white/40 hover:bg-white/50 transition'>
                  <IoSearch size={16} /> 
                  <span className='text-sm'>Send</span>
                </button>
                
              </div>
            </div>
          </div>
        </div>
      </div>
    
  );
}