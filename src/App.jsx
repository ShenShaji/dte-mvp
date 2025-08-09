import React, { useState, useEffect, useRef } from "react";

// --- DATA SETUP ---
const INITIAL_CARS_DATA = [
    { id: "v001", name: "Ferrari 250 GTO", img: "https://cdn.motor1.com/images/mgl/MkvqvX/s1/1962-ferrari-250-gto-auction.webp", year: 1962, pricePerShare: 75.0, totalShares: 500, availableShares: 40, mileage: "9,000 mi", description: "The holy grail of collector cars, a legendary racing icon.", priceHistory: [72.5, 73.0, 74.5, 73.5, 75.0] },
    { id: "v002", name: "Rolls-Royce Silver Ghost", img: "https://assets.carandclassic.com/uploads/cars/rolls-royce/C1813166/2013-rolls-royce-silver-ghost-6751ce2c268d7.jpg?fit=fillmax&h=800&ixlib=php-4.1.0&q=85&w=800&s=d2e5d66e64f3cdcfd08916491dce5735", year: 1913, pricePerShare: 30.0, totalShares: 800, availableShares: 100, mileage: "15,000 mi", description: "The epitome of early 20th-century luxury and reliability.", priceHistory: [30.5, 30.2, 29.8, 29.9, 30.0] },
    { id: "v003", name: "Bugatti Type 57 SC Atlantic", img: "https://cdn.classic-trader.com/I/images/1920_1920_inset/vehicle_ad_standard_image_890de85f2514822f9874b266a95102ab.jpg", year: 1936, pricePerShare: 80.0, totalShares: 400, availableShares: 20, mileage: "5,000 mi", description: "An automotive sculpture, one of the most exclusive cars ever.", priceHistory: [78.0, 79.0, 78.5, 79.5, 80.0] },
    { id: "v004", name: "Alfa Romeo 8C 2900B", img: "https://autorai.nl/wp-content/uploads/2018/12/alfa_romeo_8c_2900b_lungo_touring_berlinetta_1-1280x960.jpeg", year: 1938, pricePerShare: 40.0, totalShares: 700, availableShares: 80, mileage: "11,000 mi", description: "A pre-war masterpiece of Italian engineering and design.", priceHistory: [38.5, 39.0, 39.5, 40.2, 40.0] },
    { id: "v005", name: "Hispano-Suiza H6B Torpedo", img: "https://images.classic.com/vehicles/16213923abcb460a9a57da0fa87ccd218f488abc.jpg?auto=format&fit=crop&w=600&h=384", year: 1924, pricePerShare: 35.0, totalShares: 600, availableShares: 75, mileage: "14,000 mi", description: "Unique wooden-bodied marvel, a true one-of-a-kind automobile.", priceHistory: [34.0, 34.2, 34.5, 34.8, 35.0] },
    { id: "v006", name: "Talbot-Lago T150-C SS", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjohj5zWm0dfEY9YGK9bfdb8nEIN9K79Dt3w&s", year: 1937, pricePerShare: 45.0, totalShares: 650, availableShares: 60, mileage: "10,000 mi", description: "'Teardrop' coupe, a rolling example of French Art Deco style.", priceHistory: [44.0, 44.5, 43.5, 44.0, 45.0] },
    { id: "v007", name: "Delahaye 135 MS", img: "https://www.fiskens.com/blobs/images/stock/dcaa648e-ee2e-47dd-9f9f-ae7e0cc63c66.jpg?width=2000&height=1333&mode=crop", year: 1938, pricePerShare: 42.0, totalShares: 700, availableShares: 70, mileage: "13,000 mi", description: "Another stunning French 'Teardrop' design, pure elegance.", priceHistory: [41.0, 41.5, 42.5, 42.0, 42.0] },
    { id: "v008", name: "Mercedes-Benz 300 SL", img: "https://www.amalgamcollection.com/cdn/shop/articles/M5349-25_-_Mercedes_Benz_300SL_Gullwing_1.8_Scale_-_Front_3.4_Doors_Open_1024x1024.jpg?v=1560934838", year: 1954, pricePerShare: 18.0, totalShares: 1100, availableShares: 250, mileage: "28,000 mi", description: "The iconic 'Gullwing', a masterpiece of automotive engineering.", priceHistory: [17.5, 17.8, 18.2, 18.1, 18.0] },
    { id: "v009", name: "Porsche 911 (pre-1974)", img: "https://images-porsche.imgix.net/-/media/34897B6618DF4121BBF534929241156A_8B934A2458FD4A658ED398947D5005CE_020_info-slider_2-1_911_carrera_27_1974-75?w=1299&q=85&auto=format", year: 1973, pricePerShare: 8.0, totalShares: 2000, availableShares: 500, mileage: "45,000 mi", description: "The original air-cooled 911, a pure and engaging driver's car.", priceHistory: [7.8, 8.1, 8.3, 8.2, 8.0] },
    { id: "v010", name: "Aston Martin DB5", img: "https://cdn.motor1.com/images/mgl/op290/s1/first-aston-martin-db5-goldfinger-continuation-car.jpg", year: 1964, pricePerShare: 20.0, totalShares: 1000, availableShares: 200, mileage: "33,000 mi", description: "The quintessential James Bond car, a symbol of British luxury.", priceHistory: [19.5, 20.0, 20.5, 20.2, 20.0] },
    { id: "v011", name: "Lamborghini Miura", img: "https://cars.bonhams.com/_next/image.jpg?url=https%3A%2F%2Fimg2.bonhams.com%2Fimage%3Fsrc%3DImages%2Flive%2F2010-01%2F12%2F7975436-30-1.jpg&w=2400&q=75", year: 1967, pricePerShare: 22.0, totalShares: 900, availableShares: 120, mileage: "21,000 mi", description: "Considered the first supercar with its mid-engine layout.", priceHistory: [21.0, 21.5, 22.5, 22.2, 22.0] },
    { id: "v012", name: "Jaguar E-Type", img: "https://images.collectingcars.com/013936/19-08-22-JBB-09.jpg?w=1263&fit=fillmax&crop=edges&auto=format,compress&cs=srgb&q=85", year: 1961, pricePerShare: 7.5, totalShares: 1800, availableShares: 450, mileage: "25,000 mi", description: "The iconic E-Type, often called the most beautiful car ever made.", priceHistory: [7.2, 7.4, 7.3, 7.6, 7.5] }
];

// --- STYLES & ICONS ---
const COLORS = {
  bg: '#111827',
  card: 'rgba(31, 41, 55, 0.5)',
  text: '#E5E7EB',
  textSecondary: '#9CA3AF',
  accent: '#3B82F6',
  accentGlow: 'rgba(59, 130, 246, 0.5)',
  green: '#4ADE80',
  greenGlow: 'rgba(74, 222, 128, 0.5)',
  red: '#F43F5E',
  redGlow: 'rgba(244, 63, 94, 0.5)',
  border: 'rgba(55, 65, 81, 0.6)',
};

const WalletIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12V8H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h12v4"/><path d="M4 6v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2a2 2 0 1 0 0-4Z"/></svg>;
const NetworkIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m12 14 4-2"/><path d="m12 14-4-2"/><path d="m12 14-4 2"/><path d="m12 14 4 2"/><path d="m12 6-4 2"/><path d="m12 6 4 2"/></svg>;
const AddressIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M12 18h-1a2 2 0 1 1 0-4h4a2 2 0 1 0 0-4h-1"/></svg>;
const PortfolioIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>;

// --- STANDALONE COMPONENTS ---
const Logo = () => (
    <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 80 L50 20 L80 80" stroke={COLORS.accent} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M35 60 L65 60" stroke={COLORS.text} strokeWidth="8" strokeLinecap="round"/>
    </svg>
);

const MiniGraph = ({ color }) => {
  const points = "0,25 10,20 20,30 30,15 40,25 50,22 60,28 70,25";
  return (
    <svg width="70" height="30" viewBox="0 0 70 40">
      <polyline fill="none" stroke={color} strokeWidth="2" points={points}>
        <animate attributeName="points" dur="4s" repeatCount="indefinite"
          values="0,25 10,20 20,30 30,15 40,25 50,22 60,28 70,25;
                  0,15 10,28 20,20 30,30 40,15 50,25 60,22 70,28;
                  0,25 10,20 20,30 30,15 40,25 50,22 60,28 70,25" />
      </polyline>
    </svg>
  );
};

const UserProfile = ({ onClick, showDetails }) => (
    <div style={{position: 'relative', cursor: 'pointer'}} onClick={onClick}>
        <div style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
            <img src="https://img.wallpapic.com/i9743-945-439/medium/batman-christian-bale-men-suit-wallpaper.jpg" alt="Bruce Wayne" style={{width: '40px', height: '40px', borderRadius: '50%', border: `2px solid ${COLORS.border}`, objectFit: 'cover'}}/>
            <div>
                <p style={{margin: 0, fontWeight: 600, color: COLORS.text}}>Bruce Wayne</p>
                <p style={{margin: 0, fontSize: '12px', color: COLORS.textSecondary}}>Investor</p>
            </div>
        </div>
        {showDetails && (
            <div style={{position: 'absolute', top: '120%', right: 0, background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: '8px', width: '250px', backdropFilter: 'blur(10px)', zIndex: 100, padding: '16px'}}>
                <p style={{margin: 0, fontWeight: 600, borderBottom: `1px solid ${COLORS.border}`, paddingBottom: '8px', marginBottom: '8px'}}>bruce@wayne.enterprises</p>
                <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '8px'}}>
                    <span style={{color: COLORS.textSecondary}}>Member Since:</span>
                    <span>Jan 2022</span>
                </div>
                <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '14px'}}>
                    <span style={{color: COLORS.textSecondary}}>Total Trades:</span>
                    <span>42</span>
                </div>
            </div>
        )}
    </div>
);

const AppHeader = ({ onProfileClick, showProfileDetails }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', paddingBottom: '16px', borderBottom: `1px solid ${COLORS.border}` }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
      <Logo />
      <h1 style={{fontSize: '28px', fontWeight: 700, margin: 0, color: COLORS.text}}>Vintage Car Collective</h1>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <div style={{textAlign: 'right'}}>
            <p style={{margin: 0, fontSize: '12px', color: COLORS.textSecondary}}>Market Cap</p>
            <p style={{margin: 0, fontSize: '16px', color: COLORS.green, fontWeight: 600}}>+2.14%</p>
        </div>
        <MiniGraph color={COLORS.green} />
        <div style={{textAlign: 'right'}}>
            <p style={{margin: 0, fontSize: '12px', color: COLORS.textSecondary}}>VCC Index</p>
            <p style={{margin: 0, fontSize: '16px', color: COLORS.red, fontWeight: 600}}>-0.87%</p>
        </div>
        <MiniGraph color={COLORS.red} />
        <div style={{width: '1px', height: '40px', background: COLORS.border}}></div>
        <UserProfile onClick={onProfileClick} showDetails={showProfileDetails} />
    </div>
  </div>
);

const NotificationModal = ({ message, show, onClose }) => {
  if (!show) return null;
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000 }}>
      <div style={{ background: COLORS.card, padding: '25px 35px', borderRadius: 12, textAlign: 'center', border: `1px solid ${COLORS.border}`, backdropFilter: 'blur(10px)', color: COLORS.text }}>
        <p style={{ margin: '0 0 20px 0', fontSize: '16px', fontWeight: 500 }}>{message}</p>
        <button onClick={onClose} style={{ background: COLORS.accent, color: 'white', padding: '10px 25px', borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: 600 }}>OK</button>
      </div>
    </div>
  );
};

const WalletSidebar = ({ walletDetails, balance, onConnectClick, onProviderClick, showOptions, portfolioMetrics, onDisconnect }) => {
  const [hovered, setHovered] = useState(null);
  const { value, growth, percentage } = portfolioMetrics;
  const isPositive = growth >= 0;
  const POL_TO_USD = 0.24;

  return (
    <div style={{ width: 280, background: COLORS.card, padding: '24px', borderLeft: `1px solid ${COLORS.border}`, display: 'flex', flexDirection: 'column', gap: '24px', backdropFilter: 'blur(10px)' }}>
      {!walletDetails ? (
        <div style={{textAlign: 'center'}}>
          <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 700, color: COLORS.text, marginBottom: '24px' }}>My Wallet</h2>
          <button onClick={onConnectClick} style={{ width: '100%', background: COLORS.accent, color: 'white', padding: '12px', borderRadius: 8, border: 'none', fontWeight: 600, cursor: 'pointer', boxShadow: `0 0 15px ${COLORS.accentGlow}` }}>Connect to Wallet</button>
          {showOptions && (
            <div style={{ background: 'rgba(17, 24, 39, 0.8)', border: `1px solid ${COLORS.border}`, padding: '8px', borderRadius: 8, marginTop: 12, textAlign: 'left' }}>
              {['Metamask', 'Coinbase', 'Kraken'].map(provider => (
                <div key={provider} onClick={() => onProviderClick(provider)} 
                     onMouseEnter={() => setHovered(provider)} onMouseLeave={() => setHovered(null)}
                     style={{ transition: 'background-color 0.2s ease', background: hovered === provider ? 'rgba(55, 65, 81, 0.5)' : 'transparent', display: 'flex', alignItems: 'center', cursor: 'pointer', padding: '10px', borderRadius: 6, color: COLORS.text }}>
                  <img src={
                      provider === 'Metamask' ? "https://upload.wikimedia.org/wikipedia/commons/3/36/MetaMask_Fox.svg" :
                      provider === 'Coinbase' ? "https://cdn.iconscout.com/icon/free/png-256/free-coinbase-9420774-7651204.png" :
                      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy6lQFxhlUoiSvWuCkCjb16qj8jdONhW3GqA&s"
                  } alt={provider} style={{ width: 24, marginRight: 12 }} /> 
                  <span style={{fontWeight: 500}}>{provider}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', flexGrow: 1 }}>
            <div style={{ background: 'transparent', padding: '16px', borderRadius: 12, border: `1px solid ${COLORS.border}` }}>
                <h2 style={{ margin: '0 0 16px 0', fontSize: '20px', fontWeight: 700, color: COLORS.text }}>Portfolio Status</h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: COLORS.textSecondary }}>
                    <PortfolioIcon />
                    <div>
                        <p style={{ margin: 0, fontSize: '14px' }}>Value</p>
                        <p style={{ margin: 0, fontSize: '20px', fontWeight: 700, color: COLORS.text }}>{value.toFixed(2)} POL</p>
                        <div style={{ marginTop: '4px', color: isPositive ? COLORS.green : COLORS.red, fontWeight: 600, fontSize: '14px' }}>
                        <span>{isPositive ? '▲' : '▼'} {growth.toFixed(2)} ({percentage.toFixed(2)}%)</span>
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ background: 'transparent', padding: '16px', borderRadius: 12, border: `1px solid ${COLORS.border}` }}>
                <h2 style={{ margin: '0 0 16px 0', fontSize: '20px', fontWeight: 700, color: COLORS.text }}>Wallet Details</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: COLORS.textSecondary }}>
                        <WalletIcon />
                        <div>
                            <p style={{ margin: 0, fontSize: '14px' }}>Balance</p>
                            <p style={{ margin: 0, fontSize: '18px', fontWeight: 600, color: COLORS.text }}>{balance.toFixed(2)} POL</p>
                            <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: COLORS.textSecondary }}>≈ ${(balance * POL_TO_USD).toFixed(2)} USD</p>
                        </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: COLORS.textSecondary }}>
                        <NetworkIcon />
                        <div>
                            <p style={{ margin: 0, fontSize: '14px' }}>Network</p>
                            <p style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: COLORS.text }}>{walletDetails.network}</p>
                        </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: COLORS.textSecondary }}>
                        <AddressIcon />
                        <div>
                            <p style={{ margin: 0, fontSize: '14px' }}>Address</p>
                            <p style={{ margin: 0, fontSize: '14px', fontWeight: 600, color: COLORS.text, wordBreak: 'break-all' }}>{walletDetails.address}</p>
                        </div>
                    </div>
                </div>
            </div>
            <div style={{marginTop: 'auto'}}>
                <button onClick={onDisconnect} style={{ width: '100%', background: COLORS.border, color: COLORS.text, padding: '12px', borderRadius: 8, border: 'none', fontWeight: 600, cursor: 'pointer' }}>Disconnect</button>
            </div>
        </div>
      )}
    </div>
  );
};

const ActionModal = ({ car, shares, onConfirm, onClose, mode, setShares, maxShares }) => {
  const isBuy = mode === 'buy';
  if (!car) return null;
  const title = isBuy ? `Buy ${car.name}` : `Sell ${car.name}`;
  const buttonText = isBuy ? `Buy for ${(car.pricePerShare * shares).toFixed(2)} POL` : `Sell for ${(car.pricePerShare * shares).toFixed(2)} POL`;
  const buttonBg = isBuy ? COLORS.green : COLORS.red;
  const buttonGlow = isBuy ? COLORS.greenGlow : COLORS.redGlow;

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div style={{ background: COLORS.card, borderRadius: 12, boxShadow: '0 8px 24px rgba(0,0,0,0.2)', width: '90%', maxWidth: '400px', overflow: 'hidden', border: `1px solid ${COLORS.border}`, backdropFilter: 'blur(10px)', color: COLORS.text }}>
        <img src={car.img} alt={car.name} style={{ width: '100%', height: 200, objectFit: 'cover' }} />
        <div style={{ padding: '16px 20px' }}>
          <h2 style={{ marginTop: 0, marginBottom: 8 }}>{title}</h2>
          {!isBuy && <p style={{ color: COLORS.textSecondary, marginTop: 0, fontSize: 14 }}>You own <strong>{maxShares}</strong> share(s).</p>}
          {isBuy && <p style={{ color: COLORS.textSecondary, marginTop: 0, fontSize: 14 }}>{car.description}</p>}
          <div style={{ marginBottom: 16 }}>
            <label htmlFor="shares" style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>How many shares?</label>
            <input id="shares" type="number" value={shares} onChange={(e) => setShares(Number(e.target.value))} min="1" max={maxShares} style={{ width: '100%', padding: '10px', borderRadius: 6, border: `1px solid ${COLORS.border}`, background: 'rgba(17, 24, 39, 0.8)', color: COLORS.text }} />
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={onConfirm} style={{ flex: 1, background: buttonBg, color: 'white', padding: '10px 16px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 16, fontWeight: 600, boxShadow: `0 0 15px ${buttonGlow}` }}>{buttonText}</button>
            <button onClick={onClose} style={{ background: COLORS.border, color: COLORS.text, padding: '10px 16px', borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: 600 }}>Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const LineGraph = ({ data, width = 300, height = 100, isPositive }) => {
  if (!data || data.length < 2) {
    return <div style={{height, display: 'flex', alignItems: 'center', justifyContent: 'center', color: COLORS.textSecondary}}>Not enough data</div>;
  }
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min === 0 ? 1 : max - min;
  const points = data.map((d, i) => `${(i / (data.length - 1)) * width},${height - ((d - min) / range) * (height-10) + 5}`).join(' ');
  const strokeColor = isPositive ? COLORS.green : COLORS.red;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{overflow: 'visible'}}>
      <defs>
        <linearGradient id={`gradient-${strokeColor}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{stopColor: strokeColor, stopOpacity: 0.4}} />
          <stop offset="100%" style={{stopColor: strokeColor, stopOpacity: 0}} />
        </linearGradient>
      </defs>
      {[...Array(4)].map((_, i) => (
        <line key={i} x1="0" y1={(i+1)*height/4} x2={width} y2={(i+1)*height/4} stroke={COLORS.border} strokeWidth="0.5" />
      ))}
      <polyline fill={`url(#gradient-${strokeColor})`} points={`0,${height} ${points} ${width},${height}`} />
      <polyline fill="none" stroke={strokeColor} strokeWidth="3" points={points} />
    </svg>
  );
};

const HistoryModal = ({ car, onClose }) => {
  if (!car) return null;
  const startPrice = car.priceHistory[0];
  const endPrice = car.priceHistory[car.priceHistory.length - 1];
  const change = endPrice - startPrice;
  const percentageChange = (change / startPrice) * 100;
  const isPositive = change >= 0;

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div style={{ background: COLORS.card, borderRadius: 12, boxShadow: '0 8px 24px rgba(0,0,0,0.2)', width: '90%', maxWidth: '500px', overflow: 'hidden', border: `1px solid ${COLORS.border}`, backdropFilter: 'blur(10px)', color: COLORS.text }}>
        <div style={{ padding: '20px 24px' }}>
          <h2 style={{ marginTop: 0, marginBottom: 4 }}>{car.name}</h2>
          <p style={{ color: COLORS.textSecondary, marginTop: 0, fontSize: 16, marginBottom: 8 }}>Price History</p>
          <div style={{marginBottom: 24}}>
            <p style={{fontSize: '24px', fontWeight: 700, margin: 0}}>{endPrice.toFixed(2)} POL</p>
            <p style={{color: isPositive ? COLORS.green : COLORS.red, fontWeight: 600, margin: '0 0 16px 0'}}>
              {isPositive ? '+' : ''}{change.toFixed(2)} ({percentageChange.toFixed(2)}%)
            </p>
            <LineGraph data={car.priceHistory} width={450} height={150} isPositive={isPositive} />
          </div>
          <button onClick={onClose} style={{ width: '100%', background: COLORS.accent, color: 'white', padding: '10px 16px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 16, fontWeight: 600 }}>Close</button>
        </div>
      </div>
    </div>
  );
};

const CarCard = ({ car, onButtonClick, buttonText, buttonColor, sharesOwned, onHistoryClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div 
      style={{ background: COLORS.card, borderRadius: 12, boxShadow: isHovered ? `0 8px 25px rgba(0,0,0,0.2)` : `0 4px 12px rgba(0,0,0,0.1)`, transition: 'all 0.2s ease-in-out', transform: isHovered ? 'translateY(-4px)' : 'translateY(0)', border: `1px solid ${COLORS.border}`, backdropFilter: 'blur(10px)', color: COLORS.text }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img src={car.img} alt={car.name} style={{ width: '100%', height: 180, objectFit: 'cover', borderTopLeftRadius: 12, borderTopRightRadius: 12 }} />
      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', height: 'calc(100% - 180px)' }}>
        <p style={{ fontWeight: 700, margin: '0', fontSize: '18px' }}>{car.name}</p>
        <p style={{ fontSize: 14, color: COLORS.textSecondary, margin: '2px 0 8px 0' }}>{car.year}</p>
        
        <div style={{ flexGrow: 1 }}>
          {sharesOwned ? (
            <p style={{ fontSize: 14, color: COLORS.textSecondary, margin: '0 0 12px 0' }}>You own <strong>{sharesOwned}</strong> share(s)</p>
          ) : (
            <p style={{ fontSize: 14, color: COLORS.textSecondary, margin: '0 0 12px 0' }}>{car.availableShares} shares available</p>
          )}
          <p style={{ fontWeight: 700, margin: 0, fontSize: '16px' }}>{car.pricePerShare.toFixed(2)} POL / Share</p>
        </div>
        
        <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
          <button onClick={onButtonClick} style={{ flex: 2, background: buttonColor, color: 'white', padding: '10px', borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: 600, boxShadow: `0 0 15px ${buttonColor === COLORS.green ? COLORS.greenGlow : COLORS.redGlow}` }}>{buttonText}</button>
          <button onClick={onHistoryClick} style={{ flex: 1, background: COLORS.border, color: COLORS.text, padding: '10px', borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: 600 }}>History</button>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  // --- STATE MANAGEMENT ---
  const [balance, setBalance] = useState(0);
  const [walletDetails, setWalletDetails] = useState(null);
  const [showWalletOptions, setShowWalletOptions] = useState(false);
  const [showMetamaskConfirm, setShowMetamaskConfirm] = useState(false);
  const [activeTab, setActiveTab] = useState("cars");
  const [myShares, setMyShares] = useState({});
  const [transactions, setTransactions] = useState([]);
  const [carListings, setCarListings] = useState(INITIAL_CARS_DATA);
  const [selectedCarForPurchase, setSelectedCarForPurchase] = useState(null);
  const [sharesToBuy, setSharesToBuy] = useState(1);
  const [selectedCarForSale, setSelectedCarForSale] = useState(null);
  const [sharesToSell, setSharesToSell] = useState(1);
  const [selectedCarForHistory, setSelectedCarForHistory] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '' });
  const [showProfileDetails, setShowProfileDetails] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    document.body.style.backgroundColor = COLORS.bg;

    const handleClickOutside = (event) => {
        if (profileRef.current && !profileRef.current.contains(event.target)) {
            setShowProfileDetails(false);
        }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const showNotification = (message) => setNotification({ show: true, message });

  // --- BUSINESS LOGIC ---
  const handleSelectCarForPurchase = (car) => {
    if (!walletDetails) { showNotification("Please connect your wallet first!"); return; }
    const currentCarData = carListings.find(c => c.id === car.id);
    setSelectedCarForPurchase(currentCarData);
    setSharesToBuy(1);
  };

  const handleConfirmPurchase = () => {
    if (!selectedCarForPurchase) return;
    const totalCost = selectedCarForPurchase.pricePerShare * sharesToBuy;
    if (sharesToBuy <= 0) { showNotification("Please enter a valid number of shares."); return; }
    if (sharesToBuy > selectedCarForPurchase.availableShares) { showNotification(`Only ${selectedCarForPurchase.availableShares} shares are available.`); return; }
    if (balance >= totalCost) {
      setBalance(prev => prev - totalCost);
      setMyShares(prev => {
        const existing = prev[selectedCarForPurchase.id] || { count: 0, cost: 0 };
        return { ...prev, [selectedCarForPurchase.id]: { count: existing.count + sharesToBuy, cost: existing.cost + totalCost } };
      });
      setTransactions(prev => [{ type: "Buy", car: selectedCarForPurchase.name, price: totalCost, shares: sharesToBuy, date: new Date().toLocaleString() }, ...prev]);
      setCarListings(prev => prev.map(car => car.id === selectedCarForPurchase.id ? { ...car, availableShares: car.availableShares - sharesToBuy } : car));
      setSelectedCarForPurchase(null);
      showNotification(`Successfully purchased ${sharesToBuy} share(s) of ${selectedCarForPurchase.name}!`);
    } else {
      showNotification("Insufficient balance!");
    }
  };

  const handleSelectCarForSale = (car) => {
    const currentCarData = carListings.find(c => c.id === car.id);
    setSelectedCarForSale(currentCarData);
    setSharesToSell(1);
  };

  const handleConfirmSale = () => {
    if (!selectedCarForSale) return;
    const holding = myShares[selectedCarForSale.id];
    if (!holding || sharesToSell <= 0) { showNotification("Invalid sale."); return; }
    if (sharesToSell > holding.count) { showNotification(`You only own ${holding.count} shares of this car.`); return; }
    
    const avgCostPerShare = holding.cost / holding.count;
    const costOfSharesSold = avgCostPerShare * sharesToSell;
    const totalGain = selectedCarForSale.pricePerShare * sharesToSell;

    setBalance(prev => prev + totalGain);
    setMyShares(prev => ({ ...prev, [selectedCarForSale.id]: { count: holding.count - sharesToSell, cost: holding.cost - costOfSharesSold } }));
    setTransactions(prev => [{ type: "Sell", car: selectedCarForSale.name, price: totalGain, shares: sharesToSell, date: new Date().toLocaleString() }, ...prev]);
    setCarListings(prev => prev.map(car => car.id === selectedCarForSale.id ? { ...car, availableShares: car.availableShares + sharesToSell } : car));
    setSelectedCarForSale(null);
    showNotification(`Successfully sold ${sharesToSell} share(s) of ${selectedCarForSale.name}!`);
  };

  const handleWalletClick = (provider) => {
    if (provider === "Metamask") { setShowMetamaskConfirm(true); } else { connectWallet(provider); }
    setShowWalletOptions(false);
  };

  const WALLET_BALANCES = { Metamask: 9854, Coinbase: 7250, Kraken: 6555 };
  const connectWallet = (provider) => {
    setWalletDetails({ network: "Polygon Amoy", address: "0x1234...abcd", other: `${provider} connected.` });
    setBalance(WALLET_BALANCES[provider]);
  };
  const confirmMetamask = () => { connectWallet("Metamask"); setShowMetamaskConfirm(false); };
  const handleDisconnect = () => {
      setWalletDetails(null);
      setBalance(0);
  };

  const portfolioValue = Object.keys(myShares).reduce((acc, carId) => {
    const holding = myShares[carId];
    if (holding.count > 0) {
      const car = carListings.find(c => c.id === carId);
      return acc + (holding.count * car.pricePerShare);
    }
    return acc;
  }, 0);

  const totalInvested = Object.values(myShares).reduce((acc, holding) => acc + holding.cost, 0);
  const portfolioGrowth = portfolioValue - totalInvested;
  const portfolioGrowthPercentage = totalInvested > 0 ? (portfolioGrowth / totalInvested) * 100 : 0;

  // --- RENDER ---
  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: "'Inter', sans-serif", background: COLORS.bg, color: COLORS.text }}>
      <div style={{ flex: 1, padding: '24px 32px', position: 'relative' }}>
        <div ref={profileRef}>
            <AppHeader onProfileClick={() => setShowProfileDetails(prev => !prev)} showProfileDetails={showProfileDetails} />
        </div>
        <header style={{ display: 'flex', gap: 4, marginBottom: 24, background: COLORS.card, padding: '4px', borderRadius: '10px', width: 'fit-content', border: `1px solid ${COLORS.border}` }}>
          {['cars', 'mycars', 'transactions'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{ 
              padding: '8px 16px', 
              background: activeTab === tab ? COLORS.accent : 'transparent', 
              color: activeTab === tab ? 'white' : COLORS.textSecondary, 
              borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: 600,
              boxShadow: activeTab === tab ? `0 0 10px ${COLORS.accentGlow}` : 'none',
              transition: 'all 0.2s ease-in-out'
            }}>
              {tab === 'cars' ? 'Car Listings' : tab === 'mycars' ? 'My Portfolio' : 'Transactions'}
            </button>
          ))}
        </header>

        {activeTab === 'cars' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 24 }}>
            {carListings.map(car => <CarCard key={car.id} car={car} onButtonClick={() => handleSelectCarForPurchase(car)} buttonText="Buy Shares" buttonColor={COLORS.green} onHistoryClick={() => setSelectedCarForHistory(car)} />)}
          </div>
        )}
        
        {activeTab === 'mycars' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 24 }}>
              {Object.keys(myShares).filter(id => myShares[id].count > 0).length > 0 ? 
                Object.keys(myShares).filter(id => myShares[id].count > 0).map(carId => {
                  const car = carListings.find(c => c.id === carId);
                  return <CarCard key={carId} car={car} sharesOwned={myShares[carId].count} onButtonClick={() => handleSelectCarForSale(car)} buttonText="Sell Shares" buttonColor={COLORS.red} onHistoryClick={() => setSelectedCarForHistory(car)} />
                }) : <p>You do not own any car shares yet.</p>
              }
            </div>
          </div>
        )}

        {activeTab === 'transactions' && (
          <div>
            {transactions.length === 0 ? <p>No transactions yet.</p> : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {transactions.map((t, idx) => (
                  <div key={idx} style={{ background: COLORS.card, padding: '16px', borderRadius: 10, border: `1px solid ${COLORS.border}`, borderLeft: `5px solid ${t.type === 'Buy' ? COLORS.green : COLORS.red}` }}>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                      <p style={{margin: 0, fontWeight: 600, fontSize: '16px'}}>{t.type} <strong>{t.shares}x {t.car}</strong></p>
                      <p style={{margin: 0, fontWeight: 700, fontSize: '16px', color: t.type === 'Buy' ? COLORS.red : COLORS.green}}>{t.type === 'Buy' ? '-' : '+'}{t.price.toFixed(2)} POL</p>
                    </div>
                    <p style={{margin: '4px 0 0 0', color: COLORS.textSecondary, fontSize: '14px'}}>{t.date}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <WalletSidebar 
        walletDetails={walletDetails}
        balance={balance}
        showOptions={showWalletOptions}
        onConnectClick={() => setShowWalletOptions(!showWalletOptions)}
        onProviderClick={handleWalletClick}
        onDisconnect={handleDisconnect}
        portfolioMetrics={{ value: portfolioValue, growth: portfolioGrowth, percentage: portfolioGrowthPercentage }}
      />
      <NotificationModal show={notification.show} message={notification.message} onClose={() => setNotification({ show: false, message: '' })} />
      
      {selectedCarForPurchase && <ActionModal car={selectedCarForPurchase} shares={sharesToBuy} onConfirm={handleConfirmPurchase} onClose={() => setSelectedCarForPurchase(null)} mode="buy" setShares={setSharesToBuy} maxShares={selectedCarForPurchase.availableShares} />}
      {selectedCarForSale && <ActionModal car={selectedCarForSale} shares={sharesToSell} onConfirm={handleConfirmSale} onClose={() => setSelectedCarForSale(null)} mode="sell" setShares={setSharesToSell} maxShares={myShares[selectedCarForSale.id]?.count || 0} />}
      <HistoryModal car={selectedCarForHistory} onClose={() => setSelectedCarForHistory(null)} />

      {showMetamaskConfirm && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: COLORS.card, padding: 20, borderRadius: 8, textAlign: 'center', border: `1px solid ${COLORS.border}` }}>
            <p>Do you want to connect to Metamask?</p>
            <button onClick={confirmMetamask} style={{ margin: '0 8px', background: COLORS.green, color: 'white', padding: '8px 14px', borderRadius: 6, border: 'none', cursor: 'pointer' }}>Yes</button>
            <button onClick={() => setShowMetamaskConfirm(false)} style={{ margin: '0 8px', background: COLORS.red, color: 'white', padding: '8px 14px', borderRadius: 6, border: 'none', cursor: 'pointer' }}>No</button>
          </div>
        </div>
      )}
    </div>
  );
}
