


# Gate Crowd Management and Navigation System

## 📌 Overview

This project integrates **real-time crowd monitoring** with **geolocation-based navigation** to help users find the **least crowded gate** at large gatherings (e.g., fairs, religious events, stadiums).

It uses:

* **YOLOv8** for real-time crowd detection from multiple video feeds.
* **Flask backend** to serve live gate counts and locations.
* **Mapbox** on the frontend to display a map, gate locations, and directions.
* **Interactive UI** to allow users to choose specific gates or automatically get routed to the least crowded one.

---

## ⚙️ Features

* 🔴 **Real-time people counting** from multiple camera feeds (Gate 1, Gate 2, Gate 3).
* 🟢 **Flask API backend** that aggregates gate counts and locations.
* 🗺️ **Mapbox frontend** showing gates and navigation routes.
* ✅ **User geolocation detection** for personalized routing.
* 📊 **Gate selector panel** with checkboxes:

  * Users can check which gates they want to monitor.
  * Only selected gates show their live crowd count.
  * Directions default to the **least crowded gate** if no gate is selected.
* 🧭 **Route guidance** with dynamic updates as crowd counts change.

---

## 📂 Project Structure

```
projecrcount/
│
├── server.py               # Flask backend for gate counts & locations
├── multi_gate_counter.py   # YOLOv8-based multi-video crowd counter
│
├── templates/
│   └── f.html              # Frontend HTML with Mapbox integration
│
├── static/
│   └── script.js           # Frontend logic (map, routes, gate handling)
│
└── README.md               # Project documentation
```

---

## 🚀 How It Works

1. **Crowd Counting**

   * Each gate has a dedicated video feed.
   * `multi_gate_counter.py` runs YOLOv8 on all feeds in parallel.
   * People inside the designated area are counted.
   * Counts are sent to the backend via REST API.

2. **Backend (Flask)**

   * Stores live crowd counts per gate.
   * Provides APIs:

     * `/update_count` → update gate crowd count
     * `/get_counts` → get live counts for all gates
     * `/get_gate_locations` → get gate coordinates

3. **Frontend (Mapbox + HTML/JS)**

   * Detects user location.
   * Fetches live gate counts and gate locations.
   * Shows markers for all gates.
   * Displays **directions to the least crowded gate** automatically.
   * Users can check gates in the panel → only those counts appear.

---

## ▶️ Running the Project

### 1. Install dependencies

```bash
pip install flask flask-cors ultralytics opencv-python requests
```
### 2. Replace video paths
In **`multi_gate_counter.py`**, update the `VIDEO_SOURCES` dictionary with your own video file paths or camera streams:

```python
VIDEO_SOURCES = {
    1: "C:\\Path\\To\\Gate1_Video.mp4",   # Replace with actual Gate 1 video
    2: "C:\\Path\\To\\Gate2_Video.mp4",   # Replace with actual Gate 2 video
    3: "C:\\Path\\To\\Gate3_Video.mp4"    # Replace with actual Gate 3 video
}
```

⚠️ **Important:**

* You must provide **three separate video feeds** (one per gate).
* These can be local video files (`.mp4`, `.avi`) or RTSP/USB webcam streams.


### 3. Start the Flask server

```bash
python server.py
```

### 4. Start YOLOv8 multi-gate counter

```bash
python multi_gate_counter.py
```

### 5. Open the frontend

Navigate to:

```
http://127.0.0.1:5000/
```

---

## 🛠️ Technologies Used

* **Backend:** Flask, Flask-CORS
* **Computer Vision:** YOLOv8, OpenCV
* **Frontend:** HTML, JavaScript, Mapbox GL JS, Mapbox Directions API
* **Communication:** REST API (JSON)

---

## ⚠️ Known Issues & Improvements

* 🌐 Internet required for Mapbox maps.
* ⚡ Processing high-resolution videos may slow real-time performance (recommend YOLOv8n).
* 📉 False positives possible in very dense/occluded crowds.
* Future: Multi-sensor integration (e.g., WiFi density, Bluetooth beacons).

---

## ✨ Future Improvements

* Add **admin dashboard** for gate managers.
* Enable **predictive analytics** (forecast crowd build-up).
* Add **voice guidance** for accessibility.
* Deploy on **cloud servers** for scalability.

---
