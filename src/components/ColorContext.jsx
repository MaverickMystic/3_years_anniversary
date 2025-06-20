import { createContext, useState, useContext } from 'react';


const MusicColorContext = createContext();

export const MusicColorProvider = ({ children }) => {
  const [textColor, setTextColor] = useState('text-white'); // default color

  return (
    <MusicColorContext.Provider value={{ textColor, setTextColor }}>
      {children}
    </MusicColorContext.Provider>
  );
};


export const useMusicColor = () => useContext(MusicColorContext);
