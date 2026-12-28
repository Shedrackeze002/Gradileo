import { Link } from 'react-router-dom';
import { CONTACT_EMAIL, LegalLayout, Section } from './LegalLayout.tsx';

const Mail = () => (
  <a className="text-brand hover:underline" href={`mailto:${CONTACT_EMAIL}`}>
    {CONTACT_EMAIL}
  </a>
);

/** Gradileo's privacy policy, at /privacy. Keep it in step with what the app actually collects and shares. */
export default function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      updated="December 28, 2026"
      intro={
        <>
          <p>
            Gradileo (gradileo.com) is an online, mastery-based learning platform for teachers and learners anywhere in the world. It covers mathematics
            and English from Grade 5 to Grade 12, and chemistry and physics from Grade 10 to Grade 12. This policy explains what
            information Gradileo collects, how it is used and shared, and the choices you have. It applies to the Gradileo website and app.
          </p>
          <p>
            In short: we collect only what we need to run classes, lessons and assignments. We do not sell personal information, we do not show ads, and we
            do not use advertising or cross-site tracking tools. We count visits to the website with a privacy-first tool that sets no cookies and does
            not identify you (section 6).
          </p>
        </>
      }
    >
      <Section id="collect" title="1. Information we collect">
        <p>
          <strong>Account information.</strong> Your name, your email address (or, for a student account created by a teacher, a username instead of an
          email address), your password, and whether you are a teacher or a student. Passwords are stored in hashed form by our authentication provider;
          we never see them in plain text. A student who joins a class from the teacher’s class link with just a name gives only a first and last
          name: no email address, username or password (the account’s password is random and never shown to anyone), and the device they joined on
          remembers them. A name-only account that the teacher never lets into the class is deleted automatically. For teacher accounts, we also keep whether the account has been approved. For a student who finds their
          own course, we keep where they go to school (the country or curriculum they choose), so their courses can follow it; their year and other
          answers to the course questions stay in their browser.
        </p>
        <p>
          <strong>A parent’s email address for reminders (optional).</strong> A student whose account has no email address (a username from their
          teacher, or a name-only account the teacher has let into a class) may add a parent’s or guardian’s email address in Settings, so that
          reminders from classes whose teacher turned on email reminders also arrive there. We email the parent a six-digit code and explain what it
          is for; the address is used only once the student types the code back, which the parent gives them if they agree. We use the address only
          for those reminders. Teachers and other students cannot see it, and it can be changed or removed at any time in Settings.
        </p>
        <p>
          <strong>Class information.</strong> The classes you teach or join, class settings, join requests (including any short message you add),
          announcements, and course requests (the grade and course you ask for).
        </p>
        <p>
          <strong>Learning information.</strong> Answers to questions (including written answers and essays in English and chemistry), scores, feedback, progress on skills, practice history, whiteboard drawings, answers
          to live class questions, posts in the class forum, report cards, lesson edit suggestions from teachers, and the results of AI analyses that
          teachers run. A forum question is seen by the people its author chooses: only the teacher, the whole class, or the whole class without the
          author’s name (the teacher always sees who wrote it). When a teacher turns on exam
          mode for an assessment, we also record when a student leaves full screen or switches tabs during that assessment.
        </p>
        <p>
          <strong>Camera in exam mode.</strong> If a teacher requires the camera for an exam, the student’s browser shows a small camera preview so the
          student knows it is on. Nothing from the camera is recorded, saved or sent.
        </p>
        <p>
          <strong>What we do not collect.</strong> We do not ask for dates of birth, home addresses, phone numbers or school records, we do not collect
          precise location, and we do not use advertising identifiers.
        </p>
      </Section>

      <Section id="use" title="2. How we use information">
        <ul>
          <li>To create and run accounts, classes, lessons, practice, assignments, quizzes and exams.</li>
          <li>To grade work, track mastery of skills, and show students and their teachers how learning is going.</li>
          <li>To send assignment and deadline reminder emails, but only when a teacher turns them on for a class.</li>
          <li>To run the AI teaching assistant when a teacher asks for an analysis, and the AI tutor when a student studies a lesson with it (see section 3).</li>
          <li>To keep Gradileo secure, fix problems, and respond to questions and requests.</li>
        </ul>
        <p>We do not sell personal information, we do not use it for advertising, and we do not build profiles of students for anything other than their learning in Gradileo.</p>
      </Section>

      <Section id="ai" title="3. The AI features">
        <p>
          Gradileo’s AI features work the same way in mathematics, chemistry, physics and English. Each one sends an AI model provider (MiniMax) only what that
          feature needs. Gradileo does not add a student’s email address or surname from their account, but anything a student or teacher types, such
          as a written answer, a question to the tutor or a teacher’s note, is sent as it was typed. What the teacher’s AI tools write about a student
          goes to the teacher first, and the AI tutor answers the student directly. The details for each feature are below.
        </p>
        <p>
          When a teacher asks the AI teaching assistant to analyze a class or a student, Gradileo sends the AI model provider (MiniMax) the information the
          analysis needs: the class name, students’ first names and last initials, their progress on skills, recent incorrect answers with the question
          and the expected answer, and assignment titles and scores. We do not send email addresses or surnames. The analysis is shown to the teacher and
          saved with the class.
        </p>
        <p>
          When a student studies a lesson with the AI tutor, Gradileo sends MiniMax the lesson’s slides so it can write what the tutor says. This contains
          nothing about the student (in English lessons it includes the passages of poems, plays and prose that the lesson studies), and the narration
          is saved and reused for other students. When a student asks the tutor a question, Gradileo sends
          MiniMax the question, the slide it is about and the last few messages of that conversation. We do not send the student’s name or email address,
          and we do not keep the questions or answers. Students should not type personal information into a question. The tutor’s voice is recorded
          ahead of time from the lesson’s slides and played from our website; nothing the student says or types is recorded.
        </p>
        <p>
          When a teacher uses “Draft with AI” to draft an assignment, Gradileo sends MiniMax the lessons and skills chosen, the class’s average progress on
          each skill and the teacher’s own notes for the draft. This contains no student’s name or individual results. The draft goes only to the teacher,
          who checks and edits it before any student sees it. When the teacher asks for a new version of one question, Gradileo sends MiniMax that
          question, its skill and the teacher’s note.
        </p>
        <p>
          When a student submits work with a written answer or a hand-drawn graph, or a teacher asks the AI to mark or suggest a mark for one, Gradileo
          sends MiniMax the question, its marking guide and rubric, what the student typed, pictures of the student’s working on the answer canvas and,
          for a graph, positions measured from the pen strokes. We do not send the student’s name or email address. A mark given after submission is
          saved with the work, together with a short comment for the student, and the teacher can change it. A suggested mark is shown only to the
          teacher and is not saved.
        </p>
        <p>
          When a teacher asks the AI to draft a student’s report card, Gradileo sends MiniMax the student’s progress on each skill, their scores and
          the status of their work, a few recent incorrect answers with the question and the expected answer, and the teacher’s notes. We do not send
          the student’s name or email address. The draft is saved for the teacher, who edits it before sharing it with the student. If the teacher
          makes a private link for a shared report card, anyone with the link can read that card (with the student’s first name, the class and the
          teacher’s name) without signing in, until the teacher turns the link off.
        </p>
        <p>
          To keep the AI features within fair limits, Gradileo records when an account uses one: the account and the kind of request, but not what was
          asked or answered. These records are needed only for the last day, and records older than a day are deleted from time to time while
          the AI tutor is in use.
        </p>
        <p>
          A teacher can add their own key for an AI service they choose (such as OpenAI, Anthropic, Google Gemini or MiniMax) in Settings. Their
          analyses, assignment drafts, suggested marks and report card drafts then go to that service instead of MiniMax, with the same information
          described above and never a student’s name or email address, under that service’s own terms with the teacher. Gradileo stores the key
          encrypted, uses it only for that teacher’s requests and deletes it when the teacher removes it.
        </p>
        <p>The student coach and the course placement check run inside the student’s browser and do not send information to an AI provider.</p>
      </Section>

      <Section id="share" title="4. Who can see information, and who we share it with">
        <p>
          <strong>Inside Gradileo.</strong> Teachers can see the work and progress of the students in their own classes. Students can see their own work and
          what their teachers share with the class. Gradileo’s platform administrators can see account and class information when they need to run, support
          or secure the service.
        </p>
        <p>
          <strong>Service providers.</strong> We use a small number of providers to run Gradileo. They process information only to provide their service to
          us:
        </p>
        <ul>
          <li>
            <strong>Supabase</strong>: our database, sign-in and server functions. Gradileo’s data is stored in Supabase’s Canada (Central) region.
          </li>
          <li>
            <strong>Cloudflare</strong>: hosts the Gradileo website, counts visits to it without cookies (section 6) and handles email sent to gradileo.com addresses.
          </li>
          <li>
            <strong>MiniMax</strong>: the AI model provider for teacher-requested analyses, assignment drafts, suggested marks, report card drafts and the AI tutor, as described in section 3, unless a teacher chose their own AI service for their requests.
          </li>
          <li>
            <strong>Resend</strong>: our email delivery provider. It sends account emails (such as the one that confirms a new account’s email address)
            and, when a teacher turns them on, reminder emails, from gradileo.com. It receives the recipient’s email address and the message.
          </li>
          <li>
            <strong>YouTube</strong>: some lessons include explainer videos hosted on YouTube, embedded in YouTube’s privacy-enhanced mode. When you play a
            video, YouTube (Google) may collect information under{' '}
            <a className="text-brand hover:underline" href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
              Google’s Privacy Policy
            </a>
            .
          </li>
          <li>
            <strong>GitHub</strong>: when an administrator approves a request for a new course, it may be recorded as a public task that does not include
            the requester’s name or email address.
          </li>
        </ul>
        <p>
          <strong>Legal reasons.</strong> We may disclose information if the law requires it, or to protect the safety of students, users or the public.
        </p>
      </Section>

      <Section id="google" title="5. Google user data">
        <p>
          Gradileo does not offer sign-in with Google, and it does not access the Google accounts or Google data of teachers or students. Gradileo’s
          administrators use a Google API connection with the limited Google Drive scope (drive.file) only to upload Gradileo’s own explainer videos and
          related files to Gradileo’s Google Drive. With this scope, Gradileo can work only with the files it creates; it does not read, change or delete
          any other files.
        </p>
        <p>
          Gradileo’s administrators also use a Google API connection to the YouTube Data API, signed in as Gradileo’s own YouTube channel, only to
          upload Gradileo’s explainer videos to that channel and to keep their titles, descriptions, thumbnails and playlists up to date. It does not
          access the YouTube accounts or data of teachers, students or anyone else.
        </p>
        <p>
          Files uploaded to Drive this way are used only to prepare and publish Gradileo’s lesson videos. They are not shared with others, sold, or used for
          advertising. Gradileo’s use and transfer of information received from Google APIs adheres to the{' '}
          <a className="text-brand hover:underline" href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noreferrer">
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements.
        </p>
      </Section>

      <Section id="storage" title="6. Cookies and browser storage">
        <p>
          Gradileo does not set cookies. It uses your browser’s local storage to keep you signed in and to remember preferences, such as your theme and
          the last class you opened. In the demo, everything stays in your browser and nothing is sent to our servers.
        </p>
        <p>
          To understand how many people visit gradileo.com, which pages they open and how quickly pages load, the website uses Cloudflare Web
          Analytics. It sets no cookies, uses no local storage, does not fingerprint your browser or device, and does not follow you to other websites.
          It sees what any website sees when a page loads, such as the page address, the referring site, your browser and an approximate country, and
          reports only totals to us. It cannot tell us who you are, and it is not connected to your Gradileo account.
        </p>
      </Section>

      <Section id="children" title="7. Students and children">
        <p>
          Gradileo is designed for students, both in school classes and on their own. Students often join through a teacher’s class, where teachers can
          create student logins or let students join with just a name, so no email address is needed. Learners can also sign up by themselves and
          choose a course that fits where they go to school.
        </p>
        <p>
          Students who are younger than the age at which they can agree to the use of their personal information where they live (for example, under 13 in
          the United States) should use Gradileo only through their school or with the permission of a parent or guardian. Schools and teachers who use
          Gradileo with their classes are responsible for getting any consent that their school, school district or local law requires.
        </p>
        <p>If you believe a child has given us personal information without the permission they needed, contact us and we will delete it.</p>
      </Section>

      <Section id="keep" title="8. How long we keep information">
        <p>
          We keep account and class information while the account is active. You can ask us to delete your account at any time. Deleting an account deletes
          its profile and the class work linked to it. Copies in our database provider’s backups are removed as those backups expire.
        </p>
      </Section>

      <Section id="security" title="9. Security">
        <p>
          Gradileo uses encrypted connections (HTTPS), stores passwords in hashed form, and uses database access rules so that each person can see only the
          information their role allows. No system is perfectly secure, so please use a strong password and keep it private.
        </p>
      </Section>

      <Section id="choices" title="10. Your choices and rights">
        <p>
          You can see and update your name and password in Gradileo’s settings. Depending on where you live, you may also have the right to ask for a copy
          of your personal information, to correct it, or to have it deleted. To make a request, email <Mail />. Students in a school class can also ask
          their teacher or school.
        </p>
      </Section>

      <Section id="transfer" title="11. Where information is processed">
        <p>
          Gradileo’s database is in Canada. Some service providers, such as Cloudflare and the AI model provider, may process information in other
          countries to provide their services.
        </p>
      </Section>

      <Section id="changes" title="12. Changes to this policy">
        <p>
          If we change this policy, we will update the date at the top of this page. If a change is significant, we will also tell you in Gradileo or by
          email before it takes effect.
        </p>
      </Section>

      <Section id="contact" title="13. Contact us">
        <p>
          Questions or requests about privacy: email <Mail />. See also our <Link className="text-brand hover:underline" to="/terms">Terms of Service</Link>.
        </p>
      </Section>
    </LegalLayout>
  );
}
