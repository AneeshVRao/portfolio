export type SkillCategory = 
  | 'Programming Languages' 
  | 'AI & Machine Learning' 
  | 'Backend & Databases' 
  | 'Cloud, Infra & Tools' 
  | 'Frontend & Design' 
  | 'Hardware & Systems'

export interface Skill {
  id: string
  name: string
  category: SkillCategory
  featured?: boolean
}

export const skills: Skill[] = [
  // Programming Languages
  { id: 'python',          name: 'Python',                category: 'Programming Languages',   featured: true  },
  { id: 'go',              name: 'Go',                    category: 'Programming Languages' },
  { id: 'typescript',      name: 'TypeScript',            category: 'Programming Languages' },
  { id: 'javascript',      name: 'JavaScript',            category: 'Programming Languages'                    },
  { id: 'cpp',             name: 'C/C++',                 category: 'Programming Languages'                    },
  { id: 'bash',            name: 'Bash',                  category: 'Programming Languages'                    },
  { id: 'sql',             name: 'SQL',                   category: 'Programming Languages'                    },
  { id: 'matlab',          name: 'MATLAB',                category: 'Programming Languages'                    },

  // AI & Machine Learning
  { id: 'rag',             name: 'RAG',                   category: 'AI & Machine Learning',   featured: true  },
  { id: 'llms',            name: 'LLMs',                  category: 'AI & Machine Learning',   featured: true  },
  { id: 'langchain',       name: 'LangChain',             category: 'AI & Machine Learning'                    },
  { id: 'langgraph',       name: 'LangGraph',             category: 'AI & Machine Learning'                    },
  { id: 'pgvector',        name: 'pgvector',              category: 'AI & Machine Learning'                    },
  { id: 'pytorch',         name: 'PyTorch',               category: 'AI & Machine Learning' },
  { id: 'tensorflow',      name: 'TensorFlow',            category: 'AI & Machine Learning'                    },
  { id: 'huggingface',     name: 'Hugging Face',          category: 'AI & Machine Learning'                    },
  { id: 'scikit-learn',    name: 'Scikit-learn',          category: 'AI & Machine Learning'                    },
  { id: 'opencv',          name: 'OpenCV',                category: 'AI & Machine Learning'                    },
  { id: 'whisper',         name: 'Whisper',               category: 'AI & Machine Learning'                    },
  { id: 'gemini-api',      name: 'Gemini API',            category: 'AI & Machine Learning'                    },
  { id: 'openai-api',      name: 'OpenAI API',            category: 'AI & Machine Learning'                    },
  { id: 'ollama',          name: 'Ollama',                category: 'AI & Machine Learning'                    },
  { id: 'anthropic',       name: 'Anthropic SDK',         category: 'AI & Machine Learning' },

  // Backend & Databases
  { id: 'fastapi',         name: 'FastAPI',               category: 'Backend & Databases',     featured: true  },
  { id: 'nodejs',          name: 'Node.js',               category: 'Backend & Databases'                      },
  { id: 'expressjs',       name: 'Express.js',            category: 'Backend & Databases'                      },
  { id: 'flask',           name: 'Flask',                 category: 'Backend & Databases'                      },
  { id: 'postgresql',      name: 'PostgreSQL',            category: 'Backend & Databases',     featured: true  },
  { id: 'mongodb',         name: 'MongoDB',               category: 'Backend & Databases'                      },
  { id: 'firebase',        name: 'Firebase',              category: 'Backend & Databases'                      },
  { id: 'rest-api',        name: 'REST APIs',             category: 'Backend & Databases'                      },

  // Cloud, Infra & Tools
  { id: 'aws',             name: 'AWS',                   category: 'Cloud, Infra & Tools' },
  { id: 'azure',           name: 'Azure',                 category: 'Cloud, Infra & Tools'                     },
  { id: 'docker',          name: 'Docker',                category: 'Cloud, Infra & Tools',    featured: true  },
  { id: 'git',             name: 'Git',                   category: 'Cloud, Infra & Tools'                     },
  { id: 'github',          name: 'GitHub',                category: 'Cloud, Infra & Tools'                     },
  { id: 'cicd',            name: 'CI/CD (GitHub Actions)',category: 'Cloud, Infra & Tools' },
  { id: 'railway',         name: 'Railway',               category: 'Cloud, Infra & Tools'                     },
  { id: 'vercel',          name: 'Vercel',                category: 'Cloud, Infra & Tools'                     },

  // Frontend & Design
  { id: 'nextjs',          name: 'Next.js',               category: 'Frontend & Design' },
  { id: 'react',           name: 'React',                 category: 'Frontend & Design' },
  { id: 'tailwind',        name: 'Tailwind CSS',          category: 'Frontend & Design' },
  { id: 'vite',            name: 'Vite',                  category: 'Frontend & Design'                        },
  { id: 'framer-motion',   name: 'Framer Motion',         category: 'Frontend & Design'                        },
  { id: 'figma',           name: 'Figma',                 category: 'Frontend & Design'                        },

  // Hardware & Systems
  { id: 'verilog',         name: 'Verilog',               category: 'Hardware & Systems',      featured: true  },
  { id: 'vhdl',            name: 'VHDL',                  category: 'Hardware & Systems'                       },
  { id: 'hls',             name: 'Vitis HLS',             category: 'Hardware & Systems' },
  { id: 'xilinx-vivado',   name: 'Xilinx Vivado',         category: 'Hardware & Systems' },
  { id: 'microblaze',      name: 'MicroBlaze',            category: 'Hardware & Systems'                       },
  { id: 'fpga',            name: 'FPGA',                  category: 'Hardware & Systems',      featured: true  },
  { id: 'embedded-c',      name: 'Embedded C',            category: 'Hardware & Systems',      featured: true  },
  { id: 'imc',             name: 'In-Memory Computing',   category: 'Hardware & Systems'                       },
]

// Display order: hardware sits second because it is half the positioning (REFINE OC-3)
export const categories = [
  'Programming Languages',
  'Hardware & Systems',
  'AI & Machine Learning',
  'Backend & Databases',
  'Cloud, Infra & Tools',
  'Frontend & Design',
] as const

export const skillsSection = {
  eyebrow: 'Toolkit',
  heading: 'Technical Toolkit',
  sub: 'Grouped by layer; highlighted ones are what I use most.',
}
