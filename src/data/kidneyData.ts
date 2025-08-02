interface Medicine {
  name: string;
  imageUrl: string;
  timing: string;
  description: string;
}

interface DietItem {
  name: string;
  imageUrl: string;
  benefits: string;
}

interface KidneyProblem {
  problem: string;
  symptoms: string[];
  medicines: Medicine[];
  diet: DietItem[];
  precautions: string[];
}

export const kidneyData: Record<string, KidneyProblem> = {
  "కిడ్నీ స్టోన్స్": {
    problem: "కిడ్నీ స్టోన్స్",
    symptoms: [
      "తీవ్రమైన నొప్పి",
      "మూత్రం పోయేటప్పుడు మంట",
      "రక్తం కలిసిన మూత్రం",
      "తరచుగా మూత్రవిసర్జన",
      "నడుము నొప్పి"
    ],
    medicines: [
      {
        name: "సైట్రాట్ మిక్స్చర్",
        imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=200",
        timing: "రోజుకి 3 సార్లు",
        description: "స్టోన్స్ కరిగించడానికి"
      }
    ],
    diet: [
      {
        name: "నిమ్మరసం",
        imageUrl: "https://images.unsplash.com/photo-1582979512210-99b6a53386f9?auto=format&fit=crop&q=80&w=200",
        benefits: "సిట్రిక్ ఆమ్లం స్టోన్స్ ఏర్పడకుండా నివారిస్తుంది"
      }
    ],
    precautions: [
      "రోజుకి 3 లీటర్ల నీరు తాగాలి",
      "ఉప్పు తక్కువగా తీసుకోవాలి"
    ]
  },
  "గ్లోమెరులోనెఫ్రైటిస్": {
    problem: "గ్లోమెరులోనెఫ్రైటిస్",
    symptoms: [
      "మూత్రంలో రక్తం",
      "ముఖం వాపు",
      "కాళ్ళ వాపు",
      "అధిక రక్తపోటు"
    ],
    medicines: [
      {
        name: "ప్రెడ్నిసోలోన్",
        imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=200",
        timing: "రోజుకి ఒకసారి",
        description: "వాపు తగ్గించడానికి"
      }
    ],
    diet: [
      {
        name: "పప్పు జాతులు",
        imageUrl: "https://images.unsplash.com/photo-1515543904379-b0a5a3f3a2aa?auto=format&fit=crop&q=80&w=200",
        benefits: "ప్రొటీన్ అందిస్తుంది"
      }
    ],
    precautions: [
      "ఉప్పు తగ్గించాలి",
      "వ్యాయామం చేయాలి"
    ]
  },
  "పాలిసిస్టిక్ కిడ్నీ వ్యాధి": {
    problem: "పాలిసిస్టిక్ కిడ్నీ వ్యాధి",
    symptoms: [
      "నడుము నొప్పి",
      "అధిక రక్తపోటు",
      "తలనొప్పి",
      "కడుపు నొప్పి"
    ],
    medicines: [
      {
        name: "లిసినోప్రిల్",
        imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=200",
        timing: "రోజుకి రెండుసార్లు",
        description: "రక్తపోటు నియంత్రణకు"
      }
    ],
    diet: [
      {
        name: "ఆకుకూరలు",
        imageUrl: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=200",
        benefits: "పోషకాలు అందిస్తుంది"
      }
    ],
    precautions: [
      "నియమిత వైద్య పరీక్షలు",
      "తగినంత విశ్రాంతి"
    ]
  },
  "కిడ్నీ క్యాన్సర్": {
    problem: "కిడ్నీ క్యాన్సర్",
    symptoms: [
      "మూత్రంలో రక్తం",
      "నడుము నొప్పి",
      "బరువు తగ్గడం",
      "అలసట"
    ],
    medicines: [
      {
        name: "కీమోథెరపీ మందులు",
        imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=200",
        timing: "వైద్యుని సూచన మేరకు",
        description: "క్యాన్సర్ కణాలను నాశనం చేయడానికి"
      }
    ],
    diet: [
      {
        name: "పండ్లు",
        imageUrl: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&q=80&w=200",
        benefits: "రోగనిరోధక శక్తిని పెంచుతుంది"
      }
    ],
    precautions: [
      "ధూమపానం మానుకోవాలి",
      "ఆరోగ్యకరమైన జీవనశైలి"
    ]
  },
  "నెఫ్రోటిక్ సిండ్రోమ్": {
    problem: "నెఫ్రోటిక్ సిండ్రోమ్",
    symptoms: [
      "కాళ్ళు వాపు",
      "కళ్ళ చుట్టూ వాపు",
      "కడుపులో నీరు",
      "అలసట"
    ],
    medicines: [
      {
        name: "స్టెరాయిడ్స్",
        imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=200",
        timing: "వైద్యుని సూచన మేరకు",
        description: "వాపు తగ్గించడానికి"
      }
    ],
    diet: [
      {
        name: "చేపలు",
        imageUrl: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=200",
        benefits: "ప్రొటీన్ అందిస్తుంది"
      }
    ],
    precautions: [
      "ఉప్పు తగ్గించాలి",
      "నియమిత వ్యాయామం"
    ]
  }
};