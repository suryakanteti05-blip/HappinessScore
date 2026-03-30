# Happiness Index

A machine learning-based application that predicts happiness levels using data analysis and visualization.

## Project Overview

This project consists of a Python backend for machine learning model training and prediction, paired with a Node.js server and a web frontend for user interaction.

## Project Structure

```
Happiness Index/
├── backend/
│   ├── package.json          # Node.js dependencies
│   ├── server.js             # Express server
│   ├── predict.py            # Prediction script
│   ├── train_model.py        # Model training script
│   └── dataset/
│       └── happiness.csv     # Training dataset
├── frontend/
│   ├── index.html            # Main HTML file
│   ├── script.js             # Frontend JavaScript
│   └── style.css             # Styling
└── README.md                 # This file
```

## Requirements

### Backend
- **Python 3.x** - For machine learning model training and prediction
  - Required packages (see train_model.py and predict.py)
  
- **Node.js** - For running the web server
  - Dependencies listed in `backend/package.json`

### Frontend
- Modern web browser (Chrome, Firefox, Safari, Edge)

## Installation

### Backend Setup

1. **Install Python dependencies:**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```
   (Create a `requirements.txt` if not already present with necessary packages)

2. **Install Node.js dependencies:**
   ```bash
   npm install
   ```

### Frontend Setup
No installation needed - open `frontend/index.html` in a web browser or access it through the Node.js server.

## Usage

### Train the Model

To train the happiness prediction model with the dataset:

```bash
python backend/train_model.py
```

### Start the Server

To start the Node.js server:

```bash
cd backend
npm start
```

The server will be available at `http://localhost:3000` (or configured port).

### Make Predictions

Use the prediction script:

```bash
python backend/predict.py
```

Or access predictions through the web interface by opening the frontend in your browser.

## Dataset

The model is trained using `backend/dataset/happiness.csv` which contains happiness-related data points used for training the prediction model.

## Features

- Machine learning model for happiness prediction
- REST API endpoint for predictions
- Interactive web interface for users
- Real-time prediction capabilities

## Configuration

Update the following files as needed:
- `backend/server.js` - Configure server port and routes
- `backend/train_model.py` - Adjust model parameters and training configuration
- `backend/predict.py` - Fine-tune prediction logic

## Contributing

Feel free to submit issues and enhancement requests!

## License

Not specified - add your license information here.

## Support

For issues or questions, please refer to the project documentation or contact the development team.
