import { db } from "./db";
import { quotes } from "@shared/schema";

const seedQuotes = [
  {
    text: "Death is not the opposite of life, but a part of it",
    author: "Haruki Murakami",
    source: "Norwegian Wood",
    type: "definition",
  },
  {
    text: "To die will be an awfully big adventure",
    author: "J.M. Barrie",
    source: "Peter Pan",
    type: "definition",
  },
  {
    text: "I think people die when they are forgotten",
    author: "Anonymous",
    source: "Reddit",
    type: "moment",
  },
  {
    text: "Death is the veil which those who live call life; They sleep, and it is lifted",
    author: "Percy Bysshe Shelley",
    source: null,
    type: "definition",
  },
  {
    text: "People die when they stop dreaming and accept their reality",
    author: "Anonymous",
    source: "Philosophy Forum",
    type: "moment",
  },
  {
    text: "Death is simply a shedding of the physical body, like the butterfly coming out of a cocoon",
    author: "Elisabeth Kübler-Ross",
    source: null,
    type: "definition",
  },
  {
    text: "The fear of death follows from the fear of life. A man who lives fully is prepared to die at any time",
    author: "Mark Twain",
    source: null,
    type: "definition",
  },
  {
    text: "I think people truly die when the last person who remembers them dies",
    author: "Anonymous",
    source: "AskPhilosophy",
    type: "moment",
  },
  {
    text: "Death is nothing else but going home to God",
    author: "Mother Teresa",
    source: null,
    type: "definition",
  },
  {
    text: "People die when their purpose is fulfilled",
    author: "Anonymous",
    source: "Reddit r/philosophy",
    type: "moment",
  },
  {
    text: "Death is the dropping of the flower, that the fruit may swell",
    author: "Henry Ward Beecher",
    source: null,
    type: "definition",
  },
  {
    text: "Life is for the living. Death is for the dead. Let life be like music. And death a note unsaid",
    author: "Langston Hughes",
    source: null,
    type: "definition",
  },
  {
    text: "I believe people die when they give up hope",
    author: "Anonymous",
    source: "Quora",
    type: "moment",
  },
  {
    text: "Death is a challenge. It tells us not to waste time... It tells us to tell each other right now that we love each other",
    author: "Leo Buscaglia",
    source: null,
    type: "definition",
  },
  {
    text: "People die the moment they stop learning and growing",
    author: "Anonymous",
    source: "User Submission",
    type: "moment",
  },
  {
    text: "Death is not extinguishing the light; it is only putting out the lamp because the dawn has come",
    author: "Rabindranath Tagore",
    source: null,
    type: "definition",
  },
  {
    text: "The boundaries which divide Life from Death are at best shadowy and vague. Who shall say where the one ends, and where the other begins?",
    author: "Edgar Allan Poe",
    source: null,
    type: "definition",
  },
  {
    text: "I think people die when they lose their curiosity about the world",
    author: "Anonymous",
    source: "Philosophy Stack Exchange",
    type: "moment",
  },
  {
    text: "Death is the liberator of him whom freedom cannot release",
    author: "Seneca",
    source: null,
    type: "definition",
  },
  {
    text: "People die when they stop fighting for something meaningful",
    author: "Anonymous",
    source: "User Submission",
    type: "moment",
  },
  {
    text: "Death is peaceful, easy. Life is harder",
    author: "Stephenie Meyer",
    source: null,
    type: "definition",
  },
  {
    text: "While I thought that I was learning how to live, I have been learning how to die",
    author: "Leonardo da Vinci",
    source: null,
    type: "definition",
  },
  {
    text: "People truly die when their story is no longer told",
    author: "Anonymous",
    source: "Reddit r/DeepThoughts",
    type: "moment",
  },
  {
    text: "Death is only the end if you assume the story is about you",
    author: "Anonymous",
    source: "Welcome to Night Vale",
    type: "definition",
  },
  {
    text: "I believe people die when they stop loving and being loved",
    author: "Anonymous",
    source: "User Submission",
    type: "moment",
  },
  {
    text: "Death smiles at us all, but all a man can do is smile back",
    author: "Marcus Aurelius",
    source: null,
    type: "definition",
  },
  {
    text: "Death is a distant rumor to the young",
    author: "Andy Rooney",
    source: null,
    type: "definition",
  },
  {
    text: "People die when they lose the will to see tomorrow",
    author: "Anonymous",
    source: "User Submission",
    type: "moment",
  },
  {
    text: "It is not death that a man should fear, but he should fear never beginning to live",
    author: "Marcus Aurelius",
    source: null,
    type: "definition",
  },
  {
    text: "Death is a commingling of eternity with time",
    author: "John Donne",
    source: null,
    type: "definition",
  },
  {
    text: "Death is the cure for all diseases",
    author: "Thomas Browne",
    source: null,
    type: "definition",
  },
  {
    text: "People die when they stop being curious",
    author: "Anonymous",
    source: "User Submission",
    type: "moment",
  },
  {
    text: "Death is but crossing the world, as friends do the seas",
    author: "William Penn",
    source: null,
    type: "definition",
  },
  {
    text: "I think people die when they accept mediocrity",
    author: "Anonymous",
    source: "Reddit r/getmotivated",
    type: "moment",
  },
  {
    text: "Death is the last enemy; once we've got past that I think everything will be alright",
    author: "Alice Thomas Ellis",
    source: null,
    type: "definition",
  },
  {
    text: "People die when connection is lost",
    author: "Anonymous",
    source: "Philosophy Forum",
    type: "moment",
  },
  {
    text: "Death is a release from the impressions of the senses",
    author: "Marcus Aurelius",
    source: null,
    type: "definition",
  },
  {
    text: "Death is the sound of distant thunder at a picnic",
    author: "W.H. Auden",
    source: null,
    type: "definition",
  },
  {
    text: "People die when they are no longer necessary",
    author: "Anonymous",
    source: "Quora",
    type: "moment",
  },
  {
    text: "Death is the greatest form of love",
    author: "Anonymous",
    source: "User Submission",
    type: "definition",
  },
];

async function seed() {
  console.log("Seeding database with quotes...");
  
  try {
    // Insert all quotes
    await db.insert(quotes).values(seedQuotes);
    
    console.log(`Successfully seeded ${seedQuotes.length} quotes!`);
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

seed();
