import { useRef, useEffect, useState } from 'react';
import { FaPlay, FaPause } from 'react-icons/fa6';
import { IoMdSkipBackward, IoMdSkipForward } from 'react-icons/io';
import songs from './songs';
import { useMusicColor } from './ColorContext';

const GlobalAudioPlayer = ({ currentIndex, setCurrentIndex, hidden }) => {
    const audioRef = useRef();
    const { setTextColor } = useMusicColor();
    const [isPlaying, setIsPlaying] = useState(false);

    const togglePlayPause = () => {
        const audio = audioRef.current;
        if (!audio) return;

        if (audio.paused) {
            audio.play();
            setIsPlaying(true);
        } else {
            audio.pause();
            setIsPlaying(false);
        }
    };

    const nextAudio = () => {
        setCurrentIndex(prev => (prev === songs.length - 1 ? 0 : prev + 1));
    };

    const prevAudio = () => {
        setCurrentIndex(prev => (prev === 0 ? songs.length - 1 : prev - 1));
    };

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;
        if (isPlaying) {
            audio.play().catch(() => { });
        } else {
            audio.pause();
        }
        setTextColor(songs[currentIndex].color);
    }, [currentIndex]);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const handlePlay = () => setIsPlaying(true);
        const handlePause = () => setIsPlaying(false);
        const handleEnded = () => {
            setIsPlaying(false);
            nextAudio();
        };

        audio.addEventListener('play', handlePlay);
        audio.addEventListener('pause', handlePause);
        audio.addEventListener('ended', handleEnded);

        return () => {
            audio.removeEventListener('play', handlePlay);
            audio.removeEventListener('pause', handlePause);
            audio.removeEventListener('ended', handleEnded);
        };
    }, []);

    return (
        <>
            <span
                className={`${songs[currentIndex].color} text-lg font-blocky text-center block ${hidden ? 'left-2 bottom-2' : 'bottom-4 left-1/2 -translate-x-1/2 '}`}
                style={{
                    position: 'fixed',
                    bottom: '4rem',
                    zIndex: 1000,
                }}
            >
                {songs[currentIndex].name}
            </span>
            <div className={`fixed  z-[1000] w-[250px]  bg-black/60 backdrop-blur-sm rounded-xl flex items-center border border-white transition-opacity duration-300 ease-in-out ${hidden ? 'left-2 bottom-2' : 'bottom-4 left-1/2 -translate-x-1/2'}`}>
                <div className="w-12 h-12 border-r border-white flex items-center justify-center rounded-tl-xl rounded-bl-xl overflow-hidden">
                    <img src={`/covers/${songs[currentIndex].cover}`} alt="cover" className="w-full h-full object-cover" />
                </div>
                <audio ref={audioRef} src={`/audios/${songs[currentIndex].src}`}></audio>
                <div className="flex-1 flex justify-around items-center px-2">
                    <button className={`${songs[currentIndex].color} text-xl`} onClick={prevAudio}><IoMdSkipBackward /></button>
                    <button className={`${songs[currentIndex].color} text-xl`} onClick={togglePlayPause}>
                        {isPlaying ? <FaPause /> : <FaPlay />}
                    </button>
                    <button className={`${songs[currentIndex].color} text-xl`} onClick={nextAudio}><IoMdSkipForward /></button>
                </div>
            </div>
        </>
    );
};

export default GlobalAudioPlayer;
