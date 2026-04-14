// On importe un outil qui sait colorer le code (comme dans VS Code)
import { Prism as SyntaxHighLighter } from 'react-syntax-highlighter';
// On importe un thème de couleur (ici "okaidia", un style sombre classique)
import { okaidia } from 'react-syntax-highlighter/dist/esm/styles/prism';

// Définition du type de données que le composant accepte (TypeScript)
type Props = {
  sender: "user" | "ai"; // Qui envoie ? L'utilisateur ou l'IA
  text: string;          // Le contenu du message
}

const MessageBubble = ({ sender, text }: Props) => {
  // Cette "Regex" sert à repérer les blocs de code qui commencent et finissent par ```
  // Elle capture : 1. Le langage (ex: js) et 2. Le code à l'intérieur
  const codeRegex = /```(\w+)?\n([\s\S]*?)```/g;

  // On crée un tableau vide qui contiendra le message découpé en morceaux
  const parts: { type: "text" | "code"; content: string; language?: string }[] = [];
  let lastIndex = 0;
  let match;

  // BOUCLE : On parcourt le texte pour trouver des blocs de code
  while ((match = codeRegex.exec(text)) !== null) {
    // Si on trouve du texte AVANT le bloc de code, on l'ajoute comme "text"
    if (match.index > lastIndex) {
      parts.push({ type: "text", content: text.slice(lastIndex, match.index) });
    }
    // On ajoute le bloc de code trouvé avec son langage (ex: python)
    parts.push({ type: "code", content: match[2], language: match[1] || "text" });
    
    // On met à jour l'index pour continuer la recherche après ce bloc
    lastIndex = codeRegex.lastIndex;
  }

  // S'il reste du texte après le dernier bloc de code, on l'ajoute
  if (lastIndex < text.length) {
    parts.push({ type: "text", content: text.slice(lastIndex) });
  }

  return (
    /* La bulle de message : change de couleur et de place selon l'expéditeur */
    <div className={`my-2 p-3 rounded-xl max-w-[80%] break-word ${
      sender == "user" 
        ? "self-end bg-blue-600 text-white"  // Bleu à droite pour l'utilisateur
        : "self-start bg-gray-800 text-white" // Gris à gauche pour l'IA
    }`}>
      
      {/* On parcourt nos morceaux découpés pour les afficher un par un */}
      {parts.map((part, index) => part.type === "code" ? (
        /* Si c'est du code, on utilise le SyntaxHighLighter pour faire du "coloriage" */
        <SyntaxHighLighter
          key={index}
          language={part.language} // Le langage détecté (ex: javascript)
          style={okaidia}          // Le thème de couleur sombre
          wrapLines                // Retour à la ligne automatique
          showLineNumbers          // Affiche 1, 2, 3... à gauche
          className="rounded-md"
        >
          {part.content}
        </SyntaxHighLighter>
      ) : (
        /* Si c'est du texte simple, on l'affiche dans un paragraphe <p> */
        <p key={index} className="whitespace-pre-wrap">{part.content}</p>
      ))}
    </div>
  )
}

export default MessageBubble;