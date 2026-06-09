from dotenv import load_dotenv, find_dotenv

from langgraph.func import entrypoint, task
from langchain_google_genai import ChatGoogleGenerativeAI

_: bool = load_dotenv(find_dotenv())

model = ChatGoogleGenerativeAI(model="gemini-2.0-flash-exp")

# @task
# def generate_city(country: str) -> str:
#     """Generate a random city using an LLM call."""

#     response = model.invoke(
#         f"""Return the name of a random city in the {country}. Only return the name of the city.""")
#     random_city = response.content
#     return random_city


# @task
# def generate_fun_fact(city: str) -> str:
#     """Generate a fun fact about the given city."""

#     response = model.invoke(f"""Tell me a fun fact about {city}. Only return the fun fact.""")
#     fun_fact = response.content
#     return fun_fact


# @entrypoint()
# def run_workflow(country: str) -> dict:
#     """Main workflow that generates a random city and fetches a fun fact about it."""
#     city = generate_city(country).result()
#     fact = generate_fun_fact(city).result()

#     return {"fun_fact": fact, "country": country, "city": city}



# # Initialize the AI model
model = ChatGoogleGenerativeAI(model="gemini-2.0-flash-exp")

@task
def generate_city(country: str) -> str:
    """Generate a random city using an LLM call."""
    response = model.invoke(
        f"Return the name of a random city in the {country}. Only return the name of the city."
    )
    random_city = response.content
    return random_city

@task
def generate_fun_fact(city: str) -> str:
    """Generate a fun fact about the given city."""
    response = model.invoke(
        f"Tell me a fun fact about {city}. Only return the fun fact."
    )
    fun_fact = response.content
    return fun_fact

@task
def save_output_to_file(result: dict, file_format: str = "txt") -> str:
    """
    Save the output result to a file in the specified format (txt or md).
    Creates an 'output' directory if it does not exist.
    """
    output_dir = "output"
    os.makedirs(output_dir, exist_ok=True)  # Create directory if needed :contentReference[oaicite:0]{index=0}

    # Choose the file name based on format
    file_name = "output.md" if file_format.lower() == "md" else "output.txt"
    file_path = os.path.join(output_dir, file_name)
    
    # Format the content for the file
    if file_format.lower() == "md":
        content = (
            f"# Output\n\n"
            f"**Country:** {result['country']}\n\n"
            f"**City:** {result['city']}\n\n"
            f"**Fun Fact:** {result['fun_fact']}\n"
        )
    else:
        content = (
            f"Country: {result['country']}\n"
            f"City: {result['city']}\n"
            f"Fun Fact: {result['fun_fact']}\n"
        )
    
    # Write the formatted content to the file
    with open(file_path, "w", encoding="utf-8") as file:
        file.write(content)
    
    return file_path

@entrypoint()
def run_workflow(country: str, file_format: str = "txt") -> dict:
    """
    Main workflow that:
    1. Generates a random city based on the country.
    2. Fetches a fun fact about that city.
    3. Saves the output to a file in the chosen format (txt or md).
    
    Returns a dictionary containing the country, city, fun fact, and file path.
    """
    city = generate_city(country).result()
    fact = generate_fun_fact(city).result()
    
    result = {"fun_fact": fact, "country": country, "city": city}
    file_path = save_output_to_file(result, file_format).result()
    
    # Include the file path in the returned result for reference.
    result["file_path"] = file_path
    return result
