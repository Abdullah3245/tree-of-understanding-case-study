// The two user interviews I ran, with names removed. Square brackets mark details I removed or replaced
// because they could identify a participant.

export interface Turn {
  q: string
  a: string
}

export interface Interview {
  id: 'p1' | 'p2'
  label: string
  turns: Turn[]
}

export const INTERVIEWS: Interview[] = [
  {
    id: 'p1',
    label: 'P1',
    turns: [
      {
        q: 'How do you usually organize your course materials, like slides and notes?',
        a: "My course materials and slides are already posted online, so I don't organize them in any way. I also usually don't take notes in class, because the course materials already do that for me. Instead, I try to pay attention and ask questions. The courses and exams here don't require going very far back, and I usually forget what I learned within two or three weeks anyway, so taking notes doesn't feel worth it. For general course files, I keep folders on my computer and in Google Drive, organized by semester, then by course, then by category, like homework or slides. I only download slides if the instructor says they won't keep them posted on the website. For courses where I'm constantly doing work, like pre-class assignments, I import the PDFs into GoodNotes on my iPad and annotate them there. Even then, I've never gone back more than two or three documents, because the course never really asks me to look back at older material.",
      },
      {
        q: "When you're revising a concept for a midterm, how do you find the right files or course material?",
        a: "I usually start with Canvas or the course website and go through the PDFs the instructor has uploaded. If I know the concept came up in a homework, I also cross-check that homework. Since all my homework gets submitted, I know it's in one of a few places: a PDF in a folder on my laptop or in Google Drive, or in GoodNotes on my iPad. So I just check those.",
      },
      {
        q: "If you're studying a topic that comes up in several courses, like graph theory, how do you find the material?",
        a: "I don't really do that very much. It depends on the context. If I'm trying to solve a particular problem, I rely on my memory, which is pretty good at remembering where I've seen something before. If I know I've seen the topic before, I go to the course website or to whichever homework it came up in. Otherwise, I just search it online and ask Google, Claude, or ChatGPT to learn that specific thing. In general, I don't go back to my course materials that much.",
      },
      {
        q: 'What do you think of an app where you search for a concept and see every file related to it and how those files link together? Would it be useful to you?',
        a: "For my courses, I don't feel like I have that problem. Where I would find it valuable is outside of class. I'm on a student engineering team [details removed], and that's where something like this would help. Say I'm reading about one part of [our project], like [a control module], which is a circuit board. I might be reading the electrical documentation about how the components on that board were chosen. It would be useful to also have links showing how the board fits into the bigger picture: what it actually controls, what the software running on it is like and where to find it, and where the data sheets are for the chips on the board. Right now, our documentation is a mishmash of PDFs and notes in Google Drive and Notion. Otherwise you have to figure things out from the design files themselves, and there's no single source of truth anywhere. So I could see it being useful there, but I don't have that problem with my courses.",
      },
    ],
  },
  {
    id: 'p2',
    label: 'P2',
    turns: [
      {
        q: 'How do you usually organize your class materials, like slides, homework, and notes?',
        a: "I keep a separate folder for every class. Almost all of my classes have slides, so a few minutes before each class, I add the slides to that class's folder and take my notes directly on them. When I want to review, I just go back to the folder and look through it.",
      },
      {
        q: "If you're preparing a topic like user research, how do you find the slides about it?",
        a: 'I search within that class\'s folder for "user research," and the slides about it come up. Then I read through those slides to review that topic.',
      },
      {
        q: "What if the topic isn't in the file's name, only inside the file? Does search still find it?",
        a: "Yes. The search looks at the content inside the documents, not just the titles, so it still finds them. If that ever didn't work, I would try to remember which slides covered the topic and check them by hand. But that has almost never happened to me.",
      },
      {
        q: 'Do you use other tools, like Notion or Obsidian, or just your laptop\'s file system?',
        a: 'I mainly use my iPad and my computer. I use my iPad for taking notes. I use my computer to prepare and study, and I pull up all the material I need on the screen, like a practice quiz. Usually I have two screens going, one for the practice questions and one for reviewing the slides. I also keep an AI assistant open so I can ask any questions I have.',
      },
      {
        q: 'What do you think of a system where your concepts are connected instead of sitting in folders, so searching "user research" shows every related file and how it connects to your classes and assignments? Would you use it?',
        a: "I think that would be really useful, and I might consider using it. But I prefer to keep the way I'm already used to, so you would have to convince me first. If you can, I'll definitely try it. What I really value is efficiency. I would definitely prefer it if everything is already uploaded in your app or website and I don't have to open files, check them, or do the same work twice.",
      },
    ],
  },
]
