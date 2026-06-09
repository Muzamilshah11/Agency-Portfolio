from crewai.flow import Flow ,start,listen
from pydantic import BaseModel
from multicrew.crews.blog_layout_crew.BlogLayoutCrew import BlogLayoutCrew
from multicrew.crews.blog_writer_crew.BlogWriterCrew import BlogWriterCrew

class BlogState(BaseModel):
    blogtopic : str = ''    # Through Input 
    bloglayout : str = ''
    blogpost : str = ''

class Blog(Flow[BlogState]):
    """ Blog Flow Start ... """
    @start()
    def blogtopic(self):
        topic = input("Enter the blog topic: ")
        self.blogtopic = topic  
        return topic    # blogtopic Explain in BlogState pydantic
    
    @listen(blogtopic)
    def generate_bloglayout(self) -> str:
        result = BlogLayoutCrew().crew().kickoff(inputs={'topic': self.blogtopic})
        self.bloglayout = result.raw        # bloglayout Explain in BlogState pydantic
        return result.raw
    
    @listen(generate_bloglayout)
    def generate_blogpost(self) -> str:
        result = BlogWriterCrew().crew().kickoff(inputs={'layout': self.bloglayout})
        self.blogpost = result
        with open(f'{self.blogpost}blog.md', 'w') as f:
            print(f'Saving ...{self.blogpost}')
            f.write(result.raw)
            print(f':Saved:')
        return  self.blogpost
def kickoff():
    blog = Blog()
    blog.kickoff()
    # @listen(generate_blogpost)
    # def generate_blogverify(self) -> str:
    #     self.state['blogverify'] = BlogLayoutCrew().crew().agents
    #     # self.state['blogverify'] = self.blogpost.raw
    #     return self.state['blogverify']


def main():
    print("Hello from multicrew!")
    kickoff()


# from crewai.flow import Flow ,start,listen
# from pydantic import BaseModel
# from multicrew.crews.blog_layout_crew.BlogLayoutCrew import BlogLayoutCrew
# from multicrew.crews.blog_writer_crew.BlogWriterCrew import BlogWriterCrew

# class BlogState(BaseModel):
#     blogtopic : str = ''
#     bloglayout : str = ''
#     blogpost : str = ''

# class Blog(Flow[BlogState]):
#     """Blog: Flow Start"""
#     @start()
#     def blogtopic(self):
#         topic = input("Enter the blog topic: ")
#         self.blogtopic = topic
    
#     @listen(blogtopic)
#     def generate_bloglayout(self) -> str:
#         result = BlogLayoutCrew().crew().kickoff(inputs={'topic': self.blogtopic,})
#         self.bloglayout = result.raw
#         return result.raw
    
#     @listen(generate_bloglayout)
#     def generate_blogpost(self) -> str:
#         result = BlogWriterCrew().crew().kickoff(inputs={'layout': self.bloglayout})
#         self.blogpost = result
#         with open(f'{self.blogtopic}blog.md', 'w') as f:
#             print(f"Saving ...  {self.blogtopic}")
#             f.write(result.raw)
#             print(f':Saved:')
#         return result.raw

# def kickoff():
#     blog = Blog()
#     blog.kickoff()

# def main():
#     print("Hello from multicrew!")
#     kickoff()