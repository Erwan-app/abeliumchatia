
const defaultConfig = {
  theme: "light",         
  position: "bottom-right", 
  apiKey: "",               
};

export function mergeConfig(userConfig = {}) {
  return { 
    ...defaultConfig, 
    ...userConfig 
  };
}
