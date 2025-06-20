import { useEffect, useRef, useState } from 'react';
import StarsCanvas from './stars.jsx'
import { useMusicColor } from './ColorContext.jsx';

function Gallery({ urls, text }) {
    const {textColor}= useMusicColor();
    const [hoveredIndex, setHoveredIndex] = useState(null);

    const containerRef = useRef(null);

    const imageRefs = useRef([]);

    const [imageStyles, setImageStyles] = useState([]);

    useEffect(() => {
        if (!urls || urls.length === 0 || !containerRef.current) {

            setImageStyles([]);
            return;
        }

        const container = containerRef.current;
        const numImages = urls.length;


        const calculatePositions = () => {
            const curr_cw = container.clientWidth;
            const curr_ch = container.clientHeight;

            const heartSizeRatio = 0.8;

            const centerX = curr_cw / 2;
            const centerY = curr_ch / 2;

            const newImageStyles = urls.map((url, index) => {
                const imgElement = imageRefs.current[index];

                let currentImgWidth = curr_cw < 768 ? 96 : 128;
                let currentImgHeight = curr_ch < 768 ? 96 : 128;
                let currentTransform = `translateX(${centerX}px) translateY(${centerY}px) translate(-50%, -50%) rotate(0deg)`; // Default to centered, no rotation
                let currentOpacity = 0;

                if (imgElement && imgElement.offsetWidth > 0 && imgElement.offsetHeight > 0) {

                    currentImgWidth = imgElement.offsetWidth;
                    currentImgHeight = imgElement.offsetHeight;


                    const t = (index / numImages) * (Math.PI * 2) - (Math.PI / 2);


                    let x = 16 * Math.pow(Math.sin(t), 3);
                    let y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

                    const maxRawDim = 16;
                    const nor_x = x / maxRawDim;
                    const nor_y = y / maxRawDim;


                    const maxHeartDimension = Math.min(curr_cw, curr_ch) * heartSizeRatio;


                    const finalX = centerX + nor_x * (maxHeartDimension / 2);
                    const finalY = centerY + nor_y * (maxHeartDimension / 2);


                    const rotation = Math.random() * 20 - 10;

                    currentTransform = `translateX(${finalX}px) translateY(${finalY}px) translate(-50%, -50%) rotate(${rotation}deg)`;
                    currentOpacity = 1;
                }

                return {
                    left: '0px',
                    top: '0px',
                    transform: currentTransform,
                    opacity: currentOpacity,
                    zIndex: 1,
                };
            });
            setImageStyles(newImageStyles);
        };

        const timeoutId = setTimeout(() => {
            calculatePositions();
        }, 300);


        window.addEventListener('resize', calculatePositions);

        return () => {
            clearTimeout(timeoutId); 
            window.removeEventListener('resize', calculatePositions);
        }

    }, [urls, []])

    const handle_err = (e) => {
        e.target.onerror = null;
        e.target.src = `https://placehold.co/128x128/FF69B4/FFFFFF?text=Error`; 
    };

    const defaultImageUrls = Array.from({ length: 30 }).map((_, i) => `https://picsum.photos/id/${100 + i}/200/200`);
    const imagesToDisplay = urls && urls.length > 0 ? urls : defaultImageUrls;

    return (
        <div
            ref={containerRef}
            className="relative w-full min-h-screen bg-black flex items-center justify-center overflow-hidden pt-16 " 
        >
            <StarsCanvas />

            <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-20 pointer-events-none">
                <h2 className={`text-5xl md:text-7xl font-bold ${textColor} drop-shadow-xl select-none`}>
                    {text || "WE MADE IT"}
                </h2>
            </div>
        
            {imagesToDisplay.length > 0 && imageStyles.length === imagesToDisplay.length ? (
                imagesToDisplay.map((url, index) => (
                    <img
                        key={index}
                        src={url}
                        alt={`Collage image ${index + 1}`}
                        ref={el => imageRefs.current[index] = el}
                        className="absolute w-17 h-17 md:w-22 md:h-22 object-cover rounded-xl shadow-xl border-2  border-red-300 cursor-pointer  duration-200 
                         hover:w-50 hover:h-30  hover:shadow-2xl"

                        onError={handle_err}
                        style={{
                            ...imageStyles[index],
                            zIndex: hoveredIndex === index ? 50 : 1,
                        }}
                        onMouseEnter={() => setHoveredIndex(index)}
                        onMouseLeave={() => setHoveredIndex(null)}

                    />
                ))
            ) : (
                <p className="text-white text-center text-2xl z-10">
                    Preparing your collage...
                </p>
            )}
  
     
        </div>
    )
}

export default Gallery
