import json
from src.Core.logger import app_logger

def export_to_json(data_payload, output_path):
    try:
        with open(output_path, 'w', encoding='utf-8') as file_descriptor:
            json.dump(data_payload, file_descriptor, indent=4, ensure_ascii=False)
        return True
    except Exception as e:
        app_logger.error(f"JsonGenerator - Export Error: {e}")
        return False
