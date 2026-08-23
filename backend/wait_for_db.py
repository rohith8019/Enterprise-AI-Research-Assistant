import socket
import time
import sys

def wait_for_db(host="db", port=5432, timeout=60):
    start_time = time.time()
    print(f"Waiting for database at {host}:{port}...")
    while True:
        try:
            with socket.create_connection((host, port), timeout=1):
                print("Database is ready!")
                return True
        except (socket.timeout, ConnectionRefusedError):
            if time.time() - start_time > timeout:
                print(f"Error: Database at {host}:{port} was not ready after {timeout} seconds.")
                sys.exit(1)
            time.sleep(1)

if __name__ == "__main__":
    wait_for_db()
