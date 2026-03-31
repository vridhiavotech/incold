import React, { useState } from 'react';
import './AboutSociety.css';
import aboutImg from "../../assets/images/Ichari-Dam-1.jpg";
import videoFile from "../../assets/video/v2.mp4"; 
import { Play, Check, X } from 'lucide-react';

const AboutSociety = () => {
    const [isVideoOpen, setIsVideoOpen] = useState(false);

    const openVideo = () => {
        setIsVideoOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const closeVideo = () => {
        setIsVideoOpen(false);
        document.body.style.overflow = 'unset';
    };

    React.useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape' && isVideoOpen) {
                closeVideo();
            }
        };

        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [isVideoOpen]);

    return (
        <>
            <section className="about-section">
                <div className="about-container">

                    <div className="about-header-mobile">
                        <h2>About the Society</h2>
                    </div>

                    <div className="about-image-wrapper">
                        <div className="image-container">
                            <img src={aboutImg} alt="Dam Structure" className="about-img" />
                            <div className="play-button-overlay">
                                <div className="play-btn-circle" onClick={openVideo}>
                                    <div className="play-icon-inner">
                                        <Play size={24} fill="none" stroke="white" strokeWidth={2} style={{ marginLeft: '4px' }} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Text Content */}
                    <div className="about-content">
                        <h2 className="about-title-desktop">About the Society</h2>

                        <div className="about-text">
                            <p>
                                The Indian National Committee on Large Dams (INCOLD) is a non-governmental organization registered under the Societies Registration Act, 1860 in 1991. It serves as a national platform for the exchange of knowledge and experience in dam engineering, with the aim of advancing the planning, design, construction, operation, and maintenance of large dams and associated civil works.
                            </p>
                            <p>
                                INCOLD works in close collaboration with the International Commission on Large Dams (ICOLD), headquartered in Paris, and facilitates the dissemination of international best practices in India. It also promotes Indian expertise at the global level through active participation in ICOLD's technical committees and events. Currently, Indian experts serve on 12 out of 19 ICOLD technical committees.
                            </p>
                            <p>
                                Over the decades, INCOLD has focused on critical issues such as dam safety, structural performance, re-evaluation of older dams, spillway adequacy, aging effects, environmental impacts, cost assessments, trans-boundary river management, and public awareness.
                            </p>
                        </div>

                        <ul className="about-list">
                            <li>
                                <div className="check-icon"><Check size={16} strokeWidth={3} /></div>
                                <span>To promote advancements in dam planning, development, technology, research, and education at the international level.</span>
                            </li>
                            <li>
                                <div className="check-icon"><Check size={16} strokeWidth={3} /></div>
                                <span>To establish a national forum for professionals—including planners, engineers, scientists, administrators, and educators-engaged in dam engineering.</span>
                            </li>
                            <li>
                                <div className="check-icon"><Check size={16} strokeWidth={3} /></div>
                                <span>To support and collaborate with international programs and organizations in areas of mutual interest.</span>
                            </li>
                            <li>
                                <div className="check-icon"><Check size={16} strokeWidth={3} /></div>
                                <span>To provide timely information on emerging techniques, trends, and global experiences to help update domestic practices.</span>
                            </li>
                            <li>
                                <div className="check-icon"><Check size={16} strokeWidth={3} /></div>
                                <span>To facilitate knowledge sharing among specialists across disciplines through meetings, seminars, and publications.</span>
                            </li>
                            <li>
                                <div className="check-icon"><Check size={16} strokeWidth={3} /></div>
                                <span>To act as the official coordinating body in India for interactions with ICOLD.</span>
                            </li>
                        </ul>

                    </div>
                </div>
            </section>

            {/* Video Modal */}
            {isVideoOpen && (
                <div className="video-modal-overlay" onClick={closeVideo}>
                    <div className="video-modal-container" onClick={(e) => e.stopPropagation()}>
                        {/* Close Button */}
                        <button className="video-close-btn" onClick={closeVideo} aria-label="Close video">
                            <X size={28} strokeWidth={2} />
                        </button>

                        {/* Video Player */}
                        <div className="video-wrapper">
                            <video 
                                controls 
                                autoPlay
                                className="video-player"
                            >
                                <source src={videoFile} type="video/mp4" />
                                Your browser does not support the video tag.
                            </video>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default AboutSociety;