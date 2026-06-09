import os
from random import randint
from dotenv import load_dotenv, find_dotenv
from typing import TypedDict
from langgraph.func import entrypoint, task
from langchain_google_genai import ChatGoogleGenerativeAI
from litellmproject import gen_poemflow
import litellmproject.gen_poemflow


_: bool = load_dotenv(find_dotenv())

model = ChatGoogleGenerativeAI(model="gemini-2.0-flash-exp")


class InputState(TypedDict):
    topic: str


@task
def generate_sentence_count() -> int:
    """Generate a random sentence count for the poem."""
    return randint(1, 5)


@task
def generate_poem(sentence_count: int, topic: str) -> str:
    """Generate a poem based on the sentence count using the AI model."""
    prompt = f"""Write a beautiful and engaging poem about {
        topic} with exactly {sentence_count} sentences."""
    response = model.invoke(prompt)
    return response.content


@task
def save_poem(poem: str) -> str:
    """Save the poem to a file in a correct directory to avoid path errors."""
    output_dir = "output"
    os.makedirs(output_dir, exist_ok=True)
  # Ensure the directory exists
    file_path = os.path.join(output_dir, "poem.txt")

    with open(file_path, "w", encoding="utf-8") as f:
        f.write(poem)
        print(os.getcwd())


    return f"Poem saved successfully at {file_path}"


@entrypoint()
def run_workflow(input: InputState):
    """Workflow to generate and save a poem."""
    sentence_count = generate_sentence_count().result()
    poem = generate_poem(sentence_count, input.get(
        "topic", "Random Topic")).result()
    save_status = save_poem(poem).result()

    return {"sentence_count": sentence_count, "poem": poem, "status": save_status}




# # =================================================================
# Expalnation in urdu
# 📌 ضروری لائبریریاں امپورٹ کرنا
# import os  # فائل سسٹم کے ساتھ کام کرنے کے لیے
# from random import randint  # تصادفی نمبر بنانے کے لیے
# from dotenv import load_dotenv, find_dotenv  # .env فائل سے API کیز لوڈ کرنے کے لیے
# from typing import TypedDict  # کسٹم ڈیٹا اسٹرکچر بنانے کے لیے
# from langgraph.func import entrypoint, task  # LangGraph کے ورک فلو کے لیے
# from langchain_google_genai import ChatGoogleGenerativeAI  # Gemini AI ماڈل کے لیے

# # 📌 .env فائل لوڈ کرنا (اگر موجود ہو)
# _: bool = load_dotenv(find_dotenv())

# # 📌 Gemini Flash 1.5 AI ماڈل لوڈ کرنا
# model = ChatGoogleGenerativeAI(model="gemini-2.0-flash-exp")


# # 📌 InputState کلاس: نظم کے لیے موضوع (topic) رکھنے کے لیے
# class InputState(TypedDict):
#     topic: str  # نظم کے لیے منتخب کردہ موضوع


# # 📌 تصادفی جملوں کی تعداد پیدا کرنے والا فنکشن (1 سے 5 کے درمیان)
# @task
# def generate_sentence_count() -> int:
#     """نظم کے لیے 1 سے 5 جملوں کی تصادفی تعداد منتخب کریں"""
#     return randint(1, 5)  # 1 سے 5 کے درمیان ایک نمبر واپس کرے گا


# # 📌 نظم تخلیق کرنے والا فنکشن
# @task
# def generate_poem(sentence_count: int, topic: str) -> str:
#     """AI ماڈل کا استعمال کرتے ہوئے منتخب کردہ جملوں کی تعداد پر مبنی نظم تخلیق کریں"""
    
#     # 📌 AI ماڈل کے لیے پرامپٹ تیار کرنا
#     prompt = f"""Write a beautiful and engaging poem about {topic} with exactly {sentence_count} sentences."""
    
#     # 📌 AI ماڈل سے نظم حاصل کرنا
#     response = model.invoke(prompt)
    
#     return response.content  # جنریٹ شدہ نظم واپس کرے گا


# # 📌 نظم کو فائل میں محفوظ کرنے والا فنکشن
# @task
# def save_poem(poem: str) -> str:
#     """نظم کو "output" فولڈر میں محفوظ کریں"""
    
#     output_dir = "output"  # 📌 آؤٹ پٹ فولڈر کا نام
#     os.makedirs(output_dir, exist_ok=True)  # اگر فولڈر موجود نہ ہو تو بنا دے

#     file_path = os.path.join(output_dir, "poem.txt")  # 📌 فائل کا مکمل راستہ
    
#     # 📌 فائل میں نظم لکھنا
#     with open(file_path, "w", encoding="utf-8") as f:
#         f.write(poem)

#     return f"Poem saved successfully at {file_path}"  # کامیابی کا پیغام واپس کرے گا


# # 📌 مکمل ورک فلو چلانے والا فنکشن
# @entrypoint()
# def run_workflow(input: InputState):
#     """نظم بنانے اور فائل میں محفوظ کرنے کا مکمل عمل"""
    
#     # 📌 جملوں کی تعداد منتخب کرنا
#     sentence_count = generate_sentence_count().result()
    
#     # 📌 نظم تخلیق کرنا
#     poem = generate_poem(sentence_count, input.get("topic", "Random Topic")).result()
    
#     # 📌 نظم کو فائل میں محفوظ کرنا
#     save_status = save_poem(poem).result()
    
#     # 📌 نتائج واپس کرنا
#     return {"sentence_count": sentence_count, "poem": poem, "status": save_status}


# # 📌 اگر یہ فائل براہ راست چلائی جا رہی ہے، تو ایک نظم بنائیں
# # if __name__ == "__main__":
# def kickoff():
#     result = run_workflow({"topic": "Nature"})  # "Nature" کو موضوع کے طور پر سیٹ کرنا
#     print(result)  # نتائج پرنٹ کرنا
