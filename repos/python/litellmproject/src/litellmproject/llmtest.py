from litellm import completion
import os

os.environ['GEMINI_API_KEY'] = "AIzaSyA8skHAkvMSf5vMqzaAaYFLX-Ar0BD0g-I"
# def call_llm():
    # response = completion(
    #     model="gemini/gemini-1.5-flash", 
    #     messages=[{"role": "user", "content": "write code for saying hi from LiteLLM"}]
    # )
#     print ("START HERE...")
#     print(response['choices'][0]['message']['content']) 
#     print ("END")

def call_llm():
    """
    Function to interact with an LLM (Language Learning Model) and display the response.
    Supports multiple queries until the user types 'exit' or 'end'.
    """
    print("🚀 Welcome to the LLM Query Tool! Type 'exit' or 'end' to stop.\n")

    while True:
        try:
            # Get user input
            user_query = input("🎤 Enter your query (or type 'exit'/'end' to quit): ").strip()
            
            # Check if the user wants to exit
            if user_query.lower() in ["exit", "end"]:
                print("\n🛑 Exiting the LLM Query Tool. Goodbye! 👋\n")
                break

            if not user_query:
                print("❌ Error: Query cannot be empty. Please try again.\n")
                continue

            # Simulate LLM API call (replace with actual API call)
            response = completion(
            model="gemini/gemini-1.5-flash", 
            messages=[{"role": "user", "content": user_query}]
        )

            # Display the response
            print("\n🌟 INPUT QUESTION:")
            print(f"📝 {user_query}\n")

            print("🌈 OUTPUT ANSWER:")
            print(f"💡 {response['choices'][0]['message']['content']}\n")

            print("✅ END OF RESPONSE\n")

        except Exception as e:
            # Handle any unexpected errors
            print(f"❌ An error occurred: {e}\n")

# Example usage
# if __name__ == "__main__":
#     call_llm()