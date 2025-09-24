import React, { useEffect } from "react";
import { useEventListener } from "expo";
import { useVideoPlayer, VideoView } from "expo-video";
import source from "./video.mp4";

const style = {
  width: 200,
  height: 200,
  backgroundColor: "pink",
};

export default function IndexScreen() {
  const [x, setX] = React.useState(0);

  useEffect(() => {
    const i = setInterval(() => {
      setX((x) => x + 1);
    }, 500);
    return () => clearInterval(i);
  }, []);

  return <Body key={x} />;
}

const Body = () => {
  console.log("ModalScreen rendered");

  const player = useVideoPlayer(source, (videoPlayer) => {
    videoPlayer.loop = false;
    videoPlayer.muted = true;
  });

  useEventListener(player, "statusChange", (qwe) => {
    console.log("statusChange", qwe);
  });

  useEventListener(player, "playingChange", (qwe) => {
    console.log("playingChange", qwe);
  });

  useEventListener(player, "sourceLoad", (qwe) => {
    console.log("sourceLoad", qwe);
  });

  return (
      <VideoView
        style={style}
        player={player}
        allowsPictureInPicture={false}
        nativeControls={false}
        onFirstFrameRender={() => {
          console.log("onFirstFrameRender");
        }}
        contentFit="cover"
      />
  );
}

