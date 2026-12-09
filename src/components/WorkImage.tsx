import { useState } from "react";
import { MdArrowOutward } from "react-icons/md";

interface Props {
  image: string;
  alt?: string;
  video?: string;
  link?: string | null;
}

const WorkImage = ({ image, alt = "", video: videoProp, link }: Props) => {
  const [isVideo, setIsVideo] = useState(false);
  const [video, setVideo] = useState("");

  const handleMouseEnter = async () => {
    if (videoProp) {
      setIsVideo(true);
      const response = await fetch(`src/assets/${videoProp}`);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      setVideo(blobUrl);
    }
  };

  const mediaContent = (
    <>
      {link && (
        <div className="work-link" aria-hidden="true">
          <MdArrowOutward />
        </div>
      )}
      <img src={image} alt={alt} loading="lazy" />
      {isVideo && <video src={video} autoPlay muted playsInline loop></video>}
    </>
  );

  return (
    <div className="work-image">
      {link ? (
        <a
          className="work-image-in"
          href={link}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={() => setIsVideo(false)}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open live demo for ${alt}`}
          data-cursor="disable"
        >
          {mediaContent}
        </a>
      ) : (
        <div className="work-image-in">{mediaContent}</div>
      )}
    </div>
  );
};

export default WorkImage;
