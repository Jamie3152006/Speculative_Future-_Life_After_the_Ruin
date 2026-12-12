import { use, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import './Intro.css';


export default function Intro() {
    const navigate = useNavigate();
    const videoRef = useRef(null);
    const [videoEnded, setVideoEnded] = useState(false);
    const [isMuted, setIsMuted] = useState(true);

    const finished = () => {
        sessionStorage.setItem('introFinished', '1');
        navigate('homepage', {replace: true});
    };

    const toggleMute = () => {
        const video = videoRef.current;
        if(!video) return;

        const mutedStage = !isMuted;
        video.muted = mutedStage;
    }

    useEffect(() => {
        if(sessionStorage.getItem('introFinished')) {
            navigate('homepage', {replace: true});
            return;
        }
        videoRef.current.play().catch(() => setVideoEnded(true));
    }, [navigate]);

    return(
        <div className='intro'>
            <video 
            ref={videoRef}
            src="/videos/intro.mp4"
            autoPlay
            muted
            playsInline
            onEnded={finished}
            onError={finished}
        />

        {videoEnded && (
            <button className='intro-play' onClick={() => { videoRef.current.play(); setVideoEnded(false); }}>
                Click to Play
            </button>
        )}
        <button className='intro-skip' onClick={finished}>Skip</button>
        <button className='intro-sound' onClick={toggleMute} aria-label={isMuted ? 'Unmute Video' : 'Mute Video'}>
            Play Sound
        </button>
        </div>
    );
}