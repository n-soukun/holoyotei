import { clsx } from "clsx";

export interface ChatWidgetProps extends React.HTMLAttributes<HTMLDivElement> {
    videoId: string;
    height: string;
}

export const ChatWidget: React.FC<ChatWidgetProps> = ({ className, videoId, height, ...props }) => {
    return (
        <div className={clsx(" rounded-lg overflow-hidden bg-gray-200 dark:bg-zinc-800 ", className)} {...props}>
            <iframe
                width="100%"
                height={height}
                src={`https://www.youtube.com/live_chat?v=${videoId}&embed_domain=${window.location.hostname}`}
                title="YouTube Live Chat"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
            ></iframe>
        </div>
    );
};
