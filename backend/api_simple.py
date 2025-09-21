# api_simple.py - Simplified backend for testing

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import pandas as pd
from fastapi.middleware.cors import CORSMiddleware
import logging

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="OceanGPT API",
    description="Simplified API for testing frontend-backend connection",
    version="1.0.0"
)

# Allow CORS for front-end development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- MOCK DATA GENERATION ---
def generate_mock_data(query_string: str) -> pd.DataFrame:
    """Generate mock data based on query type."""
    query_lower = query_string.lower()
    
    if 'deepest' in query_lower or 'depth > 4000' in query_lower:
        return pd.DataFrame([
            {'depth': 4500, 'temperature': 1.2, 'salinity': 34.8, 'pressure': 450, 'location': 'Mariana Trench'},
            {'depth': 4200, 'temperature': 1.5, 'salinity': 34.7, 'pressure': 420, 'location': 'Pacific Abyss'},
            {'depth': 4800, 'temperature': 0.8, 'salinity': 34.9, 'pressure': 480, 'location': 'Challenger Deep'}
        ])
    elif 'salinity' in query_lower:
        return pd.DataFrame([
            {'avg_salinity': 34.7, 'min_salinity': 33.2, 'max_salinity': 36.1, 'samples': 15420}
        ])
    elif 'temperature' in query_lower or 'temp' in query_lower:
        return pd.DataFrame([
            {'depth_range': 'Surface', 'avg_temp': 22.5, 'region': 'Global Average'},
            {'depth_range': '100m', 'avg_temp': 18.2, 'region': 'Mixed Layer'},
            {'depth_range': '500m', 'avg_temp': 8.7, 'region': 'Thermocline'},
            {'depth_range': '1000m', 'avg_temp': 4.2, 'region': 'Deep Ocean'}
        ])
    elif 'float' in query_lower or 'equator' in query_lower:
        return pd.DataFrame([
            {'platform_number': 'ARGO_001', 'latitude': 0.2, 'longitude': 180.5, 'status': 'Active'},
            {'platform_number': 'ARGO_002', 'latitude': -0.1, 'longitude': 120.3, 'status': 'Active'},
            {'platform_number': 'ARGO_003', 'latitude': 0.5, 'longitude': 60.7, 'status': 'Active'}
        ])
    else:
        return pd.DataFrame([
            {'parameter': 'Temperature', 'value': 22.5, 'unit': 'Celsius', 'location': 'Surface'},
            {'parameter': 'Salinity', 'value': 34.7, 'unit': 'PSU', 'location': 'Global Average'},
            {'parameter': 'Pressure', 'value': 1.0, 'unit': 'bar', 'location': 'Surface'},
            {'parameter': 'Depth', 'value': '0-4000m', 'unit': 'Meters', 'location': 'Ocean Range'}
        ])

def generate_mock_sql(question: str) -> str:
    """Generate mock SQL queries for testing."""
    question_lower = question.lower()
    
    if 'deepest' in question_lower or 'deep' in question_lower:
        return "SELECT * FROM argo_data WHERE depth > 4000 ORDER BY depth DESC LIMIT 10;"
    elif 'salinity' in question_lower:
        return "SELECT AVG(salinity) as avg_salinity, MIN(salinity) as min_salinity, MAX(salinity) as max_salinity FROM argo_data;"
    elif 'temperature' in question_lower or 'temp' in question_lower:
        return "SELECT depth_range, AVG(temperature) as avg_temp FROM argo_data GROUP BY depth_range ORDER BY depth_range;"
    elif 'float' in question_lower or 'equator' in question_lower:
        return "SELECT platform_number, latitude, longitude FROM argo_data WHERE ABS(latitude) < 1.0 LIMIT 10;"
    else:
        return "SELECT * FROM argo_data LIMIT 5;"

def generate_mock_summary(question: str, results_df: pd.DataFrame) -> str:
    """Generate mock summaries for testing."""
    question_lower = question.lower()
    row_count = len(results_df)
    
    if 'deepest' in question_lower or 'deep' in question_lower:
        return f"Found {row_count} records from the deepest ocean measurements. These data points represent measurements taken at depths greater than 4000 meters, showing the extreme conditions in the deep ocean."
    elif 'salinity' in question_lower:
        return f"Retrieved {row_count} salinity measurements. The data shows the distribution of salt content in ocean water, which is crucial for understanding ocean circulation and marine life habitats."
    elif 'temperature' in question_lower or 'temp' in question_lower:
        return f"Found {row_count} temperature records. These measurements help track ocean warming trends and thermal structure across different depth ranges."
    elif 'float' in question_lower or 'equator' in question_lower:
        return f"Located {row_count} Argo float positions near the equator. These autonomous instruments provide continuous monitoring of ocean conditions in tropical regions."
    else:
        return f"Retrieved {row_count} ocean data records. This dataset contains valuable information about oceanographic conditions and marine environment parameters."

# --- API ENDPOINTS ---
class QueryRequest(BaseModel):
    question: str

@app.post("/ask")
def ask_question(request: QueryRequest):
    """The main API endpoint that processes user questions."""
    logger.info(f"Received question: {request.question}")
    try:
        # Generate mock SQL query
        sql_query = generate_mock_sql(request.question)
        logger.info(f"Generated SQL Query: {sql_query}")
        
        # Generate mock data
        results_df = generate_mock_data(sql_query)
        total_rows = len(results_df)
        logger.info(f"Generated {total_rows} mock records")
        
        # Generate summary
        summary = generate_mock_summary(request.question, results_df)
        
        # Convert data for JSON response
        results_json = results_df.to_dict(orient='records')
        
        return {
            "summary": summary,
            "data": results_json,
            "sql_query": sql_query,
            "retrieved_context": "Mock context for testing purposes"
        }
    except Exception as e:
        logger.exception(f"An error occurred during query processing for question: {request.question}")
        raise HTTPException(status_code=500, detail=f"An internal error occurred: {str(e)}")

@app.get("/health")
def health_check():
    """Health check endpoint."""
    return {
        "status": "online",
        "database_connection": "Mock mode - no database required",
        "rag_components": "Mock mode - using simple responses",
        "db_context_loaded": True
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
