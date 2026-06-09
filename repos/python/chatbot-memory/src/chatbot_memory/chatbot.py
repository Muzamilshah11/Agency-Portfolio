from crewai import LLM, Agent, Crew, Process, Task, Flow
from dotenv import load_dotenv
import os
from crewai.memory.storage.ltm_sqlite_storage import LTMSQLiteStorage
from crewai.memory.storage.rag_storage import RAGStorage
from crewai.memory import LongTermMemory, ShortTermMemory, EntityMemory

# Load API key from environment variables for secure access
load_dotenv()
api_key = os.getenv("GEMINI_API_KEY")

# Initialize the LLM (Language Model) with Gemini API
llm = LLM(model="gemini/gemini-2.0-flash-exp", api_key=api_key)

# Define the ChatBot class, inheriting from Flow for structured execution
class ChatBot(Flow):
    def __init__(self):
        # Create directories for memory storage to prevent file access issues
        os.makedirs("./content/long_term", exist_ok=True)
        os.makedirs("./content/short_term", exist_ok=True)
        os.makedirs("./content/entity", exist_ok=True)
        
        # Initialize the conversational agent with role, goal, and backstory
        self.chat_agent = Agent(
            role="Conversational AI Assistant",
            goal="Have meaningful and contextual conversations with users",
            backstory="""You are an AI-powered chatbot designed to assist users with their
                questions across various topics. Known for being approachable, you engage
                in conversations with empathy, clarity, and a touch of humor""",
            verbose=True,  # Show detailed output for debugging
            allow_delegation=False,  # Agent works independently
            llm=llm,  # Use the initialized LLM
        )
        
        # Create a single Crew instance with memory enabled for efficiency
        self.crew = Crew(
            agents=[self.chat_agent],
            tasks=[],  # Tasks will be added dynamically during conversation
            process=Process.sequential,  # Process tasks one by one
            memory=True,  # Enable memory to maintain context
            verbose=True,  # Show detailed execution logs
            long_term_memory=LongTermMemory(
                storage=LTMSQLiteStorage(db_path="./content/long_term/mydatabase.db")
            ),
            short_term_memory=ShortTermMemory(
                storage=RAGStorage(
                    type="short_term",
                    path="./content/short_term",
                    embedder_config={
                        "provider": "google",
                        "config": {
                            "model": "models/text-embedding-004",
                            "api_key": api_key,
                        },
                    },
                )
            ),
            entity_memory=EntityMemory(
                storage=RAGStorage(
                    type="entity_storage",
                    path="./content/entity",
                    embedder_config={
                        "provider": "google",
                        "config": {
                            "model": "models/text-embedding-004",
                            "api_key": api_key,
                        },
                    },
                )
            ),
        )

    # Create a task for the agent based on user input, with personalization
    def create_conversation_task(self, user_input):
        # Check entity memory for user's name to personalize the greeting
        user_name = self.crew.entity_memory.get("user_name")
        if user_name:
            greeting = f"Hello again, {user_name}!"
        else:
            greeting = "Hello! It's nice to meet you."
        
        return Task(
            description=f"""{greeting} Process the user's message: {user_input}. Maintain context from previous interactions and provide a precise, to-the-point response.""",
            expected_output="""A conversational response that answers the user's question clearly""",
            agent=self.chat_agent,
        )

    # Handle user input and return the chatbot's response
    def chat(self, user_input):
        try:
            # Create and add a new task to the existing crew
            task = self.create_conversation_task(user_input)
            self.crew.tasks.append(task)
            
            # Execute the crew and return the result
            result = self.crew.kickoff()
            return result
        except Exception as e:
            # Return a friendly error message if something goes wrong
            return f"Sorry, I encountered an error: {str(e)}. Please try again."

    # Start the chatbot conversation loop with a professional introduction
    def kickoff(self):
        # Display a welcome message and instructions for the user
        print("Welcome to the ChatBot! I'm here to assist you with any questions or topics you'd like to discuss.")
        print("You can start by typing your message. To exit, type 'exit', 'quit', or 'bye'.")
        print("\nChatBot: Hello! I'm your AI assistant. I can remember our conversation and maintain context. What would you like to discuss?")
        
        # Main conversation loop
        while True:
            try:
                user_input = input("\nYou: ").strip()  # Get user input and remove extra spaces
                if user_input.lower() in ["exit", "quit", "bye"]:
                    print("\nChatBot: Goodbye! It was wonderful talking with you. Take care!")
                    break
                if not user_input:
                    print("\nChatBot: I didn't catch that. Could you please say something?")
                    continue
                response = self.chat(user_input)  # Get chatbot response
                print(f"\nChatBot: {response}")  # Display response
            except KeyboardInterrupt:
                print("\n\nChatBot: Goodbye! Have a great day!")  # Handle Ctrl+C gracefully
                break
            except Exception as e:
                print(f"\nChatBot: I encountered an error: {str(e)}. Let's continue our conversation!")

# # Function to instantiate and start the chatbot
# def kickoff():
#     chatbot = ChatBot()
#     chatbot.kickoff()

# Run the chatbot if this file is executed directly
# if __name__ == "__main__":
#     kickoff()
def kickoff():
    obj=ChatBot()
    result=obj.kickoff()