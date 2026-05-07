import { Question } from '../types/quiz';

export const QUESTIONS: Question[] = [
  {
    id: 'q1',
    unit: 'Unit III: Tourism Products',
    text: 'Which of the following UNESCO World Heritage sites in India is famous for its intricate rock-cut architecture representing three different religions?',
    options: [
      { id: 'a', text: 'Ajanta Caves' },
      { id: 'b', text: 'Ellora Caves' },
      { id: 'c', text: 'Elephanta Caves' },
      { id: 'd', text: 'Badami Caves' }
    ],
    correctOptionId: 'b',
    explanation: 'Ellora Caves represents Hindu, Buddhist, and Jain rock-cut temples. Ajanta is strictly Buddhist.'
  },
  {
    id: 'q2',
    unit: 'Unit VI: Tourism Management & Marketing',
    text: 'In the 7 Ps of Tourism Marketing, which "P" refers to the specific environment in which the service is delivered?',
    options: [
      { id: 'a', text: 'Process' },
      { id: 'b', text: 'People' },
      { id: 'c', text: 'Physical Evidence' },
      { id: 'd', text: 'Promotion' }
    ],
    correctOptionId: 'c',
    explanation: 'Physical Evidence refers to the environment in which the service is delivered and where the firm and customer interact.'
  },
  {
    id: 'q3',
    unit: 'Unit V: Travel Agency & Tour Operations',
    text: 'What is the primary role of IATA (International Air Transport Association)?',
    options: [
      { id: 'a', text: 'Regulating global railway routes' },
      { id: 'b', text: 'Setting standards for airline safety and security' },
      { id: 'c', text: 'Managing all travel agencies in a country' },
      { id: 'd', text: 'Deciding visa policies for nations' }
    ],
    correctOptionId: 'b',
    explanation: 'IATA is the trade association for the world’s airlines, supporting many areas of aviation activity and helping formulate industry policy on critical aviation issues.'
  },
  {
    id: 'q4',
    unit: 'Unit IV: Tourism Geography',
    text: 'Which National Park in India is designated as a UNESCO World Heritage Site and is home to the world\'s largest population of Great One-Horned Rhinoceroses?',
    options: [
      { id: 'a', text: 'Jim Corbett National Park' },
      { id: 'b', text: 'Kaziranga National Park' },
      { id: 'c', text: 'Gir National Park' },
      { id: 'd', text: 'Manas National Park' }
    ],
    correctOptionId: 'b',
    explanation: 'Kaziranga National Park in Assam is famous for the one-horned rhinoceros and is a UNESCO site.'
  },
  {
    id: 'q5',
    unit: 'Unit III: Tourism Products',
    text: 'MICE tourism is a niche market that stands for:',
    options: [
      { id: 'a', text: 'Management, Information, Culture, Education' },
      { id: 'b', text: 'Meetings, Incentives, Conferences, Exhibitions' },
      { id: 'c', text: 'Marketing, Innovation, Creative, Events' },
      { id: 'd', text: 'Membership, International, Cargo, Economy' }
    ],
    correctOptionId: 'b',
    explanation: 'MICE stands for Meetings, Incentives, Conferences, and Exhibitions.'
  },
  {
    id: 'q6',
    unit: 'Unit I: Tourism History and Concepts',
    text: 'Who is widely recognized as the "Father of Modern Tourism" for organizing the first mass-group tour?',
    options: [
      { id: 'a', text: 'Marco Polo' },
      { id: 'b', text: 'Thomas Cook' },
      { id: 'c', text: 'Alexander von Humboldt' },
      { id: 'd', text: 'Stephan Thomas' }
    ],
    correctOptionId: 'b',
    explanation: 'Thomas Cook organized the first group tour in 1841, laying the foundation for the modern travel agency business.'
  },
  {
    id: 'q7',
    unit: 'Unit IV: Tourism Geography',
    text: 'The "Nilgiri Biosphere Reserve," include areas from which of the following states?',
    options: [
      { id: 'a', text: 'Karnataka, Tamil Nadu, and Kerala' },
      { id: 'b', text: 'Andhra Pradesh, Odisha, and West Bengal' },
      { id: 'c', text: 'Maharashtra and Gujarat' },
      { id: 'd', text: 'Rajasthan and Madhya Pradesh' }
    ],
    correctOptionId: 'a',
    explanation: 'The Nilgiri Biosphere Reserve spans across parts of Tamil Nadu, Kerala, and Karnataka.'
  },
  {
    id: 'q8',
    unit: 'Unit V: Travel Agency & Tour Operations',
    text: 'UFTAA is a global organization representing travel agents. What does UFTAA stand for?',
    options: [
      { id: 'a', text: 'Union of Federated Travel Agents Association' },
      { id: 'b', text: 'United Federation of Travel Agents\' Associations' },
      { id: 'c', text: 'Universal Federation of Travel Agency Associations' },
      { id: 'd', text: 'Unique Forum for Travel and Airline Agents' }
    ],
    correctOptionId: 'b',
    explanation: 'UFTAA stands for United Federation of Travel Agents\' Associations.'
  },
  {
    id: 'q9',
    unit: 'Unit III: Tourism Products',
    text: 'Which form of tourism specifically aims to minimize the negative impacts on the environment and maximize benefits to local people while maintaining the natural ecosystem?',
    options: [
      { id: 'a', text: 'Mass Tourism' },
      { id: 'b', text: 'Medical Tourism' },
      { id: 'c', text: 'Eco-tourism' },
      { id: 'd', text: 'Urban Tourism' }
    ],
    correctOptionId: 'c',
    explanation: 'Eco-tourism is defined as responsible travel to natural areas that conserves the environment and improves the well-being of local people.'
  },
  {
    id: 'q10',
    unit: 'Unit VI: Tourism Management & Marketing',
    text: 'The "Incredible India" international marketing campaign was launched by the Ministry of Tourism in which year?',
    options: [
      { id: 'a', text: '1995' },
      { id: 'b', text: '2000' },
      { id: 'c', text: '2002' },
      { id: 'd', text: '2005' }
    ],
    correctOptionId: 'c',
    explanation: 'The "Incredible India" campaign was launched in 2002 to promote tourism in India globally.'
  }
];
