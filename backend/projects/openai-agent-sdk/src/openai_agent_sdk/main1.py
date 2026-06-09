# First Demo of OpenAI Agent SDK how it works

from dotenv import load_dotenv, find_dotenv
import os
from openai import AsyncOpenAI
from agents import Agent, OpenAIChatCompletionsModel, Runner, set_tracing_disabled
import chainlit as cl

load_dotenv(find_dotenv())
Gemini_key = os.getenv("GEMINI_API_KEY")

client = AsyncOpenAI(
    api_key=Gemini_key,
    base_url="https://generativelanguage.googleapis.com/v1beta/openai/",
)

set_tracing_disabled(disabled=True)
def run():

    agent = Agent(
        name="Assistant",
        instructions="You are helpful assistant. Responding all questions or topics the user will want like a expert and genuis",
        model=OpenAIChatCompletionsModel(model="gemini-2.0-flash", openai_client=client),
    )

    result = Runner.run_sync(
        agent,
        "who is the founder of Islam.",
    )
    print(result.final_output)

if __name__ == "__main__":
    run()