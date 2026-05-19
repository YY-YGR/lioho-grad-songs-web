import { useState } from 'react';
import './index.css';

const songData = [
  {
    year: 2015,
    songName: "捨不得",
    batch: "高中部第 55 屆 / 國中部第 12 屆",
    youtubeUrl: "https://www.youtube.com/watch?v=rDj9ai20qSo",
    description: "2015 年六和高中畢業歌",
  },
  {
    year: 2016,
    songName: "這一刻",
    batch: "高中部第 56 屆 / 國中部第 13 屆",
    youtubeUrl: "https://www.youtube.com/watch?v=ripOCtOtEWk",
    description: "2016 年六和高中畢業歌",
  },
  {
    year: 2017,
    songName: "青春就這麼簡單",
    batch: "高中部第 57 屆 / 國中部第 14 屆",
    youtubeUrl: "https://www.youtube.com/watch?v=5mTRp3uTcsE", 
    description: "2017 年六和高中畢業歌",
  },
  {
    year: 2018,
    songName: "在下告辭啦",
    batch: "高中部第 58 屆 / 國中部第 15 屆",
    youtubeUrl: "https://www.youtube.com/watch?v=OvobCuneQYY",
    description: "2018 年六和高中饒舌畢業歌",
  },
  {
    year: 2019,
    songName: "願未來我們都",
    batch: "高中部第 59 屆 / 國中部第 16 屆",
    youtubeUrl: "https://www.youtube.com/watch?v=sp0rH4fpHEw",
    description: "2019 年六和高中畢業歌",
  },
  {
    year: 2020,
    songName: "曾經，我們瘋狂",
    batch: "高中部第 60 屆 / 國中部第 17 屆",
    youtubeUrl: "https://www.youtube.com/watch?v=57zCjwUEmu8",
    description: "2020 年六和高中畢業歌",
  },
  {
    year: 2021,
    songName: "",
    batch: "高中部第 61 屆 / 國中部第 18 屆",
    youtubeUrl: "",
    description: "2021 年六和高中畢業歌",
  },
  {
    year: 2022,
    songName: "Moving on",
    batch: "高中部第 62 屆 / 國中部第 19 屆",
    youtubeUrl: "https://www.youtube.com/watch?v=IhjLwXeYfxI",
    description: "2022 年六和高中畢業歌",
  },
  {
    year: 2023,
    songName: "我的青春裡有你",
    batch: "高中部第 63 屆 / 國中部第 20 屆",
    youtubeUrl: "https://www.youtube.com/watch?v=y5x2d8yqnTU",
    description: "2023 年六和高中畢業歌",
  },
  {
    year: 2024,
    songName: "翼日tomorrow",
    batch: "高中部第 64 屆 / 國中部第 21 屆",
    youtubeUrl: "https://www.youtube.com/watch?v=4hBsFBuCTMI",
    description: "2024 年六和高中畢業歌",
  },
  {
    year: 2025,
    songName: "說不出再見",
    batch: "高中部第 65 屆 / 國中部第 22 屆",
    youtubeUrl: "https://www.youtube.com/watch?v=UNvBYoo3xuE",
    description: "2025 年六和高中畢業歌",
  },
  {
    year: 2026,
    songName: "Last Party",
    batch: "高中部第 66 屆 / 國中部第 23 屆",
    youtubeUrl: "https://www.youtube.com/watch?v=UNvBYoo3xuE",
    description: "2026 年六和高中畢業歌"
  }
];

function App() {
  const [expandedYear, setExpandedYear] = useState<number | null>(null);
  const sortedSongs = [...songData].sort((a, b) => b.year - a.year);

  const toggleCard = (year: number) => {
    setExpandedYear(expandedYear === year ? null : year);
  };

  const getYoutubeId = (url: string | null) => {
    if (!url) return null;
    const splitUrl = url.split('v=');
    if (splitUrl.length > 1) {
      return splitUrl[1].split('&')[0];
    }
    return null;
  };

  return (
    <div className="container">
      {/* 頭部區塊：加入手帳貼紙元素 */}
      <div className="header-section">
        <div className="sticker sticker-1">🎓 青春無敵</div>
        <div className="sticker sticker-2">🎸 狂飆那年</div>
        <div className="sticker sticker-3">✨ 我們的歌</div>
        
        <h1 className="title">六和高中歷屆畢業歌</h1>
        <br />
        
        {/* NFC 掃描成功解鎖徽章 */}
        <div className="nfc-success-badge">
          <div className="badge-header">
            <span className="badge-status">NFC 感應成功</span>
          </div>
          <div className="badge-body">
            <div className="badge-body-text">
              <span className="main-text">歡迎來到六和畢業歌時光機！</span>
              <span className="sub-text">嗶！專屬記憶已解鎖 ✨</span>
            </div>
            <span className="badge-cd-icon">💿</span>
          </div>
        </div>
      </div>
      
      <div className="song-list">
        {sortedSongs.map((song) => {
          const isExpanded = expandedYear === song.year;
          const ytId = getYoutubeId(song.youtubeUrl);

          return (
            <div 
              key={song.year} 
              className={`song-card ${isExpanded ? 'expanded' : ''}`}
              onClick={() => toggleCard(song.year)}
            >
              <div className="song-header">
                <div className="year-badge">{song.year}</div>
                <div className="song-info">
                  <h2>{song.songName}</h2>
                  <p>{song.batch}</p>
                </div>
                <div className="expand-icon">
                  {isExpanded ? '▲' : '▼'}
                </div>
              </div>

              {isExpanded && (
                <div className="song-details" onClick={(e) => e.stopPropagation()}>
                  <p className="description">{song.description}</p>
                  
                  {ytId ? (
                    <div className="video-container">
                      <iframe 
                        src={`https://www.youtube.com/embed/${ytId}`} 
                        title={`${song.year} 畢業歌預覽`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen
                      ></iframe>
                    </div>
                  ) : (
                    <div className="no-video">影片待發布...</div>
                  )}

                  {song.youtubeUrl && (
                    <a 
                      href={song.youtubeUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="yt-link"
                    >
                      前往 YouTube 聆聽 ➔
                    </a>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;