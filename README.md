# 🎮 Tic-Tac-Toe Game

A modern, feature-rich Tic-Tac-Toe game built with React, Tailwind CSS, Node.js, and Socket.io. Play against AI, friends locally, or challenge players online!

## ✨ Features

### Game Modes
- **👥 Two-Player Local Mode**: Play with a friend on the same device
- **🤖 vs AI Mode**: Challenge an unbeatable AI using the minimax algorithm
- **🌐 Online Multiplayer**: Real-time gameplay with friends using Socket.io

### UI/UX Features
- 🎨 Beautiful, modern UI with Tailwind CSS
- ✨ Smooth animations and transitions
- 🏆 Winning line highlighting
- 📱 Fully responsive design
- 🎯 Turn indicators and game status display
- 🔄 Reset and new game functionality

### Technical Features
- ⚛️ Built with React functional components and hooks
- 🎯 Clean, modular code architecture
- 🧠 Minimax algorithm for AI opponent
- 🔌 Real-time multiplayer with Socket.io
- 🎨 Styled with Tailwind CSS

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/tic-tac-toe.git
cd tic-tac-toe
```

2. **Install frontend dependencies**
```bash
npm install
```

3. **Install backend dependencies (for multiplayer)**
```bash
cd server
npm install
cd ..
```

### Running the Application

#### Development Mode

1. **Start the backend server** (for multiplayer functionality):
```bash
cd server
npm start
```
The server will run on `http://localhost:3001`

2. **Start the React app** (in a new terminal):
```bash
npm start
```
The app will open at `http://localhost:3000`

#### Production Build

1. **Build the React app**:
```bash
npm run build
```

2. **Serve the build**:
```bash
npx serve -s build
```

## 🎮 How to Play

### Local Two-Player Mode
1. Select "Two Players" mode
2. Click "Start Game"
3. Players take turns clicking on the grid
4. First to get 3 in a row wins!

### vs AI Mode
1. Select "vs AI" mode
2. Click "Start Game"
3. You play as X, AI plays as O
4. Try to beat the unbeatable AI!

### Online Multiplayer
1. Select "Online" mode
2. Either create a new room or join an existing one
3. Share the room code with your friend
4. Play in real-time!

## 📁 Project Structure

```
tic-tac-toe/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── GameBoard.jsx       # Game grid component
│   │   ├── GameStatus.jsx      # Status display component
│   │   ├── GameControls.jsx    # Control buttons component
│   │   ├── ResultModal.jsx     # Game result modal
│   │   └── OnlineGame.jsx      # Online multiplayer component
│   ├── utils/
│   │   └── gameLogic.js        # Game logic and AI
│   ├── App.js                  # Main app component
│   ├── index.js                # Entry point
│   └── index.css               # Global styles
├── server/
│   ├── server.js               # Express + Socket.io server
│   └── package.json
├── tailwind.config.js
├── package.json
└── README.md
```

## 🚢 Deployment

### Frontend Deployment (Vercel)

1. **Install Vercel CLI**:
```bash
npm i -g vercel
```

2. **Build and deploy**:
```bash
npm run build
vercel --prod
```

3. **Environment Variables**:
   - Add `REACT_APP_SERVER_URL` with your backend URL

### Alternative Frontend Deployment (Netlify)

1. **Build the project**:
```bash
npm run build
```

2. **Deploy to Netlify**:
   - Drag and drop the `build` folder to [Netlify](https://app.netlify.com/drop)
   - Or use Netlify CLI:
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=build
```

### Backend Deployment (Render)

1. **Create a new Web Service on [Render](https://render.com)**

2. **Configure the service**:
   - **Build Command**: `cd server && npm install`
   - **Start Command**: `cd server && npm start`
   - **Environment Variables**:
     - `PORT`: (Render provides this)
     - `CLIENT_URL`: Your frontend URL

3. **Deploy**:
   - Connect your GitHub repository
   - Render will automatically deploy on push

### Backend Deployment (Heroku)

1. **Install Heroku CLI**

2. **Create a new Heroku app**:
```bash
heroku create your-app-name
```

3. **Add buildpack**:
```bash
heroku buildpacks:add heroku/nodejs
```

4. **Deploy**:
```bash
git add .
git commit -m "Deploy to Heroku"
git push heroku main
```

5. **Set environment variables**:
```bash
heroku config:set CLIENT_URL=https://your-frontend-url.com
```

### Backend Deployment (Railway)

1. **Install Railway CLI**:
```bash
npm i -g @railway/cli
```

2. **Deploy**:
```bash
cd server
railway login
railway init
railway up
```

3. **Add environment variables in Railway dashboard**:
   - `CLIENT_URL`: Your frontend URL

## 🔧 Configuration

### Environment Variables

**Frontend (.env)**:
```
REACT_APP_SERVER_URL=http://localhost:3001
```

**Backend (server/.env)**:
```
PORT=3001
CLIENT_URL=http://localhost:3000
```

## 🛠️ Technologies Used

### Frontend
- **React** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Socket.io-client** - Real-time communication

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **Socket.io** - Real-time bidirectional communication
- **CORS** - Cross-origin resource sharing

## 📝 Game Logic

### Win Detection
The game checks for wins across:
- 3 rows
- 3 columns
- 2 diagonals

### AI Algorithm (Minimax)
The AI uses the minimax algorithm to:
- Evaluate all possible moves
- Choose the optimal move
- Never lose (at worst, draws)

### Multiplayer Architecture
- Room-based system
- Real-time synchronization
- Automatic cleanup on disconnect

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Socket.io for real-time communication
- The open-source community

## 📧 Contact

For any questions or suggestions, please open an issue on GitHub.

---

**Enjoy the game! 🎮**
