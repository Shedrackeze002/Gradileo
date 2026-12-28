/**
 * The data API used by every screen. Two implementations exist:
 *  - DemoApi: everything runs in this browser (localStorage). Great for trying Gradileo.
 *  - SupabaseApi: real multi-user backend (Postgres + Auth + Edge Functions + cron).
 */
import type { Integrity } from '@engine/integrity.ts';
import type { TutorAnswer, TutorChunk, TutorQuestion, TutorScript } from '@engine/ai/tutor.ts';
import type { DraftRequest, DraftResult, RegenerateRequest, RegenerateResult } from '@engine/ai/builder.ts';
import type { MarkResult } from '@engine/ai/marking.ts';
import type { ProviderId } from '@engine/ai/providers.ts';
import type { RubricLevels } from '@engine/rubric.ts';
import type { ReportCardContent } from '@engine/ai/reportCard.ts';
import type {
  AdminAuditEntry,
  AdminClassRow,
  AdminOverview,
  AdminUserFilter,
  AdminUserRow,
  PlatformSettings,
  Announcement,
  AppNotification,
  Assignment,
  Board,
  BoardInput,
  ClassRoom,
  ClassJoinRequest,
  CourseRequest,
  CourseRequestInput,
  CourseRequestStatus,
  LessonEdit,
  LessonEditInput,
  LessonEditStatus,
  ClassSettings,
  JoinDecision,
  JoinLinkClass,
  JoinResult,
  MyJoinRequest,
  Insight,
  LessonCompletion,
  LessonPrefs,
  LiveAnswer,
  LiveQuestion,
  Presentation,
  ClassQuestion,
  NewStudentCredential,
  NotificationEmail,
  Profile,
  ProposedAction,
  ReportCard,
  SharedReportCard,
  ForumPost,
  ForumVisibility,
  Publication,
  Resource,
  Role,
  SkillEvent,
  SkillMastery,
  StoredResponse,
  Submission,
  ItemRef,
} from './types.ts';

export interface SubmissionFilter {
  classId?: string;
  assignmentId?: string;
  studentId?: string;
  /** Also return attempts a teacher reopened (kept for the record). Off by default. */
  includeReopened?: boolean;
}

export interface SignUpInput {
  fullName: string;
  email: string;
  password: string;
  role: Role;
  joinCode?: string;
}

export type TutorReply<T> = T & { source: 'minimax' | 'offline'; model: string | null };

export interface AiConfigStatus {
  /** Whether live AI analysis is available. */
  live: boolean;
  model: string | null;
  note: string;
  /** The teacher's own AI service, when they added a key of their own (then without the platform's limits). */
  own?: OwnAiInfo | null;
}

/** A teacher's own AI service, as they see it: never the key itself, only its last characters. */
export interface OwnAiInfo {
  provider: ProviderId;
  model: string;
  baseUrl: string;
  hint: string;
  updatedAt: string;
}

/** What the teacher types to add or change their own AI service. A blank key keeps the saved one. */
export interface OwnAiInput {
  provider: ProviderId;
  model: string;
  baseUrl: string;
  apiKey: string;
}

export interface DataApi {
  readonly mode: 'demo' | 'supabase';

  // Auth
  getCurrentUser(): Promise<Profile | null>;
  onAuthChange(cb: (user: Profile | null) => void): () => void;
  signIn(identifier: string, password: string): Promise<Profile>;
  signUp(input: SignUpInput): Promise<Profile>;
  signOut(): Promise<void>;
  updateProfile(patch: Partial<Pick<Profile, 'fullName' | 'avatarColor' | 'curriculum'>>): Promise<Profile>;
  changePassword(newPassword: string): Promise<void>;
  /** Emails a link that lets the owner of the address choose a new password. Never says whether the account exists. */
  requestPasswordReset(email: string): Promise<void>;
  /** Sends the "confirm your address" email again to someone who signed up but has not confirmed. */
  resendConfirmation(email: string): Promise<void>;
  /** A student without an email address may add one (theirs or a parent's) for class reminders. */
  getNotificationEmail(): Promise<NotificationEmail>;
  /** Sends a six-digit code to the address. */
  requestNotificationEmail(email: string): Promise<NotificationEmail>;
  confirmNotificationEmail(code: string): Promise<NotificationEmail>;
  removeNotificationEmail(): Promise<NotificationEmail>;

  // Classes and people
  listMyClasses(): Promise<ClassRoom[]>;
  getClass(id: string): Promise<ClassRoom | null>;
  createClass(input: { name: string; section?: string | null; courseId: string; joinApproval?: boolean }): Promise<ClassRoom>;
  updateClass(id: string, patch: { name?: string; section?: string | null; settings?: Partial<ClassSettings>; archived?: boolean }): Promise<ClassRoom>;
  /** Deletes the class and everything in it (roster, assignments, submissions, grades). Teacher of the class only. */
  deleteClass(id: string): Promise<void>;
  regenerateJoinCode(id: string): Promise<ClassRoom>;
  joinClass(code: string): Promise<ClassRoom>;
  /** Use a class code: join straight away, or send the teacher a request when the class asks for approval. */
  requestToJoin(code: string, message?: string): Promise<JoinResult>;
  listMyJoinRequests(): Promise<MyJoinRequest[]>;
  listJoinRequests(classId: string): Promise<ClassJoinRequest[]>;
  decideJoinRequest(requestId: string, approve: boolean): Promise<void>;
  /** Several decisions at once (the teacher ticks the names they know). */
  decideJoinRequests(classId: string, decisions: JoinDecision[]): Promise<void>;
  /** The class behind a join link, or null when the link is not valid. Needs no sign-in. */
  classForJoinLink(code: string): Promise<JoinLinkClass | null>;
  /**
   * Joins a class by link with only a first and last name: makes a student account without an
   * email or password, signs this device in to it, and asks the teacher.
   */
  joinWithName(code: string, firstName: string, lastName: string): Promise<{ profile: Profile; result: JoinResult }>;
  /**
   * When the teacher matched this device's request to a student already in the class, this device
   * takes over that student's account. Returns the student's profile, or null when there is nothing to take over.
   */
  claimMatchedAccount(): Promise<Profile | null>;
  /** A student's own self-paced class for a course (made the first time); every lesson is open. */
  startSelfPaced(courseId: string): Promise<ClassRoom>;
  listRoster(classId: string): Promise<Profile[]>;
  getProfile(id: string): Promise<Profile | null>;
  removeStudent(classId: string, studentId: string): Promise<void>;
  /**
   * A teacher moves students from one of their classes into another of their active classes, or
   * adds them to it while they stay in the first (keepInSource). Past work stays with the class it
   * was done in; skill mastery goes with the student. Returns how many students were moved or added.
   */
  moveStudents(input: { fromClassId: string; toClassId: string; studentIds: string[]; keepInSource: boolean }): Promise<number>;
  createStudentAccounts(classId: string, names: string[]): Promise<NewStudentCredential[]>;
  /** A teacher gives a student who signs in with a username a new temporary password. */
  resetStudentPassword(classId: string, studentId: string): Promise<NewStudentCredential>;

  // Curriculum
  listPublications(classId: string): Promise<Publication[]>;
  setPublished(classId: string, lessonId: string, published: boolean): Promise<void>;
  /** The lessons the signed-in teacher has marked as covered with this class. */
  listCompletedLessons(classId: string): Promise<LessonCompletion[]>;
  setLessonCompleted(classId: string, lessonId: string, completed: boolean): Promise<void>;
  listResources(classId: string): Promise<Resource[]>;
  addResource(input: Omit<Resource, 'id' | 'createdAt'>): Promise<Resource>;
  deleteResource(id: string): Promise<void>;

  // Presenting: hidden blocks and saved whiteboards
  getLessonPrefs(classId: string, lessonId: string): Promise<LessonPrefs>;
  setHiddenBlocks(classId: string, lessonId: string, hidden: string[]): Promise<LessonPrefs>;
  /** Teachers get every board of the class; students only the ones shared with them. */
  listBoards(classId: string, lessonId: string): Promise<Board[]>;
  saveBoard(input: BoardInput): Promise<Board>;
  setBoardShared(id: string, shared: boolean): Promise<void>;
  deleteBoard(id: string): Promise<void>;

  // Live class questions
  /** Sends a question to the class; any question still open in the class is closed first. */
  openLiveQuestion(input: { classId: string; lessonId: string | null; skillId: string; difficulty: 1 | 2 | 3; seed: number }): Promise<LiveQuestion>;
  closeLiveQuestion(id: string): Promise<void>;
  /** The class's most recent question from the last few hours, open or closed. */
  currentLiveQuestion(classId: string): Promise<LiveQuestion | null>;
  /** Teachers get every answer; students only their own. */
  listLiveAnswers(questionId: string): Promise<LiveAnswer[]>;
  /** A student's answer; it can be changed until the question closes. */
  submitLiveAnswer(questionId: string, responses: string[]): Promise<void>;
  /** Calls back when a live question or answer in the class changes. */
  subscribeLive(classId: string, cb: () => void): () => void;

  // Students' questions during a presentation
  /** Starts presenting a lesson to the class, or keeps it going: present mode calls it every minute. */
  startPresenting(classId: string, lessonId: string): Promise<Presentation>;
  stopPresenting(classId: string): Promise<void>;
  /** The lesson the teacher is presenting to the class now, if any. */
  currentPresentation(classId: string): Promise<Presentation | null>;
  /** A student's question to the teacher while they present: at most five in ten minutes. */
  askQuestion(input: { classId: string; body: string; anonymous: boolean }): Promise<ClassQuestion>;
  /** Newest first. Teachers get every question in the class; students only their own. */
  listClassQuestions(classId: string, filter?: { lessonId?: string; presentedAt?: string }): Promise<ClassQuestion[]>;
  setQuestionStatus(id: string, status: 'answered' | 'skipped'): Promise<void>;
  deleteQuestion(id: string): Promise<void>;
  /** Calls back when the class's presentation or its questions change. */
  subscribeQuestions(classId: string, cb: () => void): () => void;

  // Assignments
  listAssignments(classId: string): Promise<Assignment[]>;
  getAssignment(id: string): Promise<Assignment | null>;
  saveAssignment(input: Partial<Assignment> & { classId: string }): Promise<Assignment>;
  publishAssignment(id: string): Promise<Assignment>;
  deleteAssignment(id: string): Promise<void>;
  remindNow(assignmentId: string): Promise<number>;

  // Submissions
  /** Attempts a teacher reopened are left out unless includeReopened is set (they no longer count). */
  listSubmissions(filter: SubmissionFilter): Promise<Submission[]>;
  getSubmission(id: string): Promise<Submission | null>;
  startSubmission(assignmentId: string): Promise<Submission>;
  /** The server's clock, in milliseconds. A time limit counts down against it, not the device's clock. */
  serverNow(): Promise<number>;
  startPractice(classId: string, skillIds: string[]): Promise<Submission>;
  saveProgress(submissionId: string, patch: { responses: Record<number, StoredResponse>; items?: ItemRef[]; integrity?: Integrity }): Promise<void>;
  submit(submissionId: string, patch: { responses: Record<number, StoredResponse>; items: ItemRef[]; integrity?: Integrity }): Promise<Submission>;
  /** Teacher: unlock an attempt that exam mode locked; the student may leave it as many times again. */
  unlockAttempt(submissionId: string): Promise<void>;
  /**
   * The teacher's mark on one question, 0..1; null on an auto-graded question restores the automatic
   * mark. On a question with a rubric, `rubric` (a level on every criterion) sets the score instead.
   */
  gradeManual(submissionId: string, itemIndex: number, score01: number | null, comment?: string, rubric?: RubricLevels): Promise<Submission>;
  returnSubmission(submissionId: string, feedback: string): Promise<Submission>;
  /** Teacher: reopen a submitted attempt. It is kept but stops counting; returns the student's fresh attempt. */
  reopenSubmission(submissionId: string): Promise<Submission>;

  // Mastery & analytics
  listMastery(filter: { classId?: string; studentId?: string }): Promise<SkillMastery[]>;
  listEvents(filter: { classId: string; studentId?: string; sinceDays?: number }): Promise<SkillEvent[]>;

  // Notifications & announcements
  listNotifications(): Promise<AppNotification[]>;
  markNotificationsRead(ids: string[] | 'all'): Promise<void>;
  subscribeNotifications(cb: (n: AppNotification) => void): () => void;
  listAnnouncements(classId: string): Promise<Announcement[]>;
  postAnnouncement(classId: string, title: string, body: string): Promise<Announcement>;

  // AI teaching assistant
  aiStatus(): Promise<AiConfigStatus>;
  /** A teacher's own AI service and key ("bring your own key"), used for their AI work in place of Gradileo's. */
  getOwnAi(): Promise<OwnAiInfo | null>;
  /** Tests the service with one small request, then saves it (the key encrypted on the server). */
  saveOwnAi(input: OwnAiInput): Promise<OwnAiInfo>;
  deleteOwnAi(): Promise<void>;
  listInsights(classId: string, studentId?: string | null): Promise<Insight[]>;
  generateInsight(classId: string, studentId: string | null): Promise<Insight>;
  setActionStatus(insightId: string, actionId: string, status: ProposedAction['status']): Promise<void>;
  /** "Draft with AI" in the assignment builder: a draft for the teacher to review (offline if the AI is off). */
  draftAssignment(classId: string, request: DraftRequest): Promise<DraftResult>;
  /** "Regenerate" on one question in the builder: a new question in the same format and skill. */
  regenerateQuestion(classId: string, request: RegenerateRequest): Promise<RegenerateResult>;
  /**
   * An AI-suggested mark for a written response, for the class's teacher. `pages` are the canvas
   * pages as images (the teacher's browser draws them); no name is sent. Nothing is saved.
   */
  suggestMark(submissionId: string, itemIndex: number, pages: string[]): Promise<MarkResult>;
  /**
   * Has the AI mark the written responses of a submitted attempt that are still waiting. It runs by
   * itself after a student submits; this is the second try, and the teacher's button for older work.
   */
  autoMark(submissionId: string): Promise<Submission>;

  // Class forum: students' questions and replies; the teacher sees every author and moderates
  /** The class's forum as the caller may see it, oldest first. */
  listForum(classId: string): Promise<ForumPost[]>;
  /** A new question (no topicId, with a title) or a reply; returns its id. */
  forumPost(input: { classId: string; topicId?: string | null; title?: string; body: string; visibility?: ForumVisibility }): Promise<string>;
  /** The teacher pins, marks answered or hides a post; a question's author may mark it answered. */
  moderateForumPost(id: string, patch: { pinned?: boolean; answered?: boolean; hidden?: boolean }): Promise<void>;
  /** Its author or the teacher removes a post (a question with its replies). */
  deleteForumPost(id: string): Promise<void>;

  // Report cards: the AI drafts one for a student, the teacher edits and shares it
  /** Teachers get their class's cards; a student gets their own shared ones. Newest first. */
  listReportCards(filter: { classId?: string; studentId?: string }): Promise<ReportCard[]>;
  getReportCard(id: string): Promise<ReportCard | null>;
  /** A new draft card for a student, written by the AI (or offline), for the class's teacher. */
  writeReportCard(classId: string, studentId: string, opts: { period: string; notes?: string }): Promise<ReportCard>;
  saveReportCard(id: string, patch: { period: string; content: ReportCardContent }): Promise<ReportCard>;
  /** Shares a card with its student (who is notified), or takes it back to a draft and ends its link. */
  shareReportCard(id: string, share: boolean): Promise<ReportCard>;
  /** Turns a shared card's private link for parents on (its token) or off (null). */
  reportCardLink(id: string, on: boolean): Promise<string | null>;
  /** A shared card by its private link; works without signing in. */
  sharedReportCard(token: string): Promise<SharedReportCard | null>;
  deleteReportCard(id: string): Promise<void>;

  // AI tutor (any signed-in student)
  /** What the tutor says at each step of a run of a lesson's slides (offline narration if the AI is off). */
  tutorScript(lessonId: string, chunk: TutorChunk): Promise<TutorReply<{ script: TutorScript }>>;
  /** The tutor's answer to a student's question about a slide. */
  askTutor(question: TutorQuestion): Promise<TutorReply<{ answer: TutorAnswer }>>;

  /** Demo only: run the scheduler (deadline reminders). Supabase runs this on a cron. */
  runScheduledJobs(): Promise<void>;

  // Platform administration (platform administrators only; every change is audited)
  signupConfig(): Promise<PlatformSettings>;
  adminOverview(): Promise<AdminOverview>;
  adminListUsers(filter: AdminUserFilter): Promise<{ rows: AdminUserRow[]; total: number }>;
  adminListClasses(filter: { search?: string; limit?: number; offset?: number }): Promise<{ rows: AdminClassRow[]; total: number }>;
  adminSetTeacherStatus(userId: string, status: 'approved' | 'rejected' | 'pending'): Promise<void>;
  adminSetPlatformAdmin(userId: string, on: boolean): Promise<void>;
  adminSetUserDisabled(userId: string, disabled: boolean): Promise<void>;
  /** Sets a new temporary password and returns it (shown once). */
  adminResetPassword(userId: string): Promise<string>;
  adminGetSettings(): Promise<PlatformSettings>;
  adminSetSettings(patch: Partial<PlatformSettings>): Promise<PlatformSettings>;
  adminAuditLog(limit?: number): Promise<AdminAuditEntry[]>;
  adminListCourseRequests(status?: CourseRequestStatus): Promise<CourseRequest[]>;
  adminUpdateCourseRequest(id: string, patch: { status: CourseRequestStatus; note?: string | null; issueUrl?: string | null }): Promise<void>;

  adminListLessonEdits(status?: LessonEditStatus): Promise<LessonEdit[]>;
  adminDecideLessonEdit(id: string, status: 'approved' | 'declined' | 'reverted', note?: string | null): Promise<void>;

  // Lesson edits: approved ones apply to every class; teachers suggest new ones
  listApprovedLessonEdits(lessonId: string): Promise<LessonEdit[]>;
  listMyLessonEdits(lessonId: string): Promise<LessonEdit[]>;
  suggestLessonEdit(input: LessonEditInput): Promise<LessonEdit>;
  withdrawLessonEdit(id: string): Promise<void>;

  // Course requests (any signed-in user)
  requestCourse(input: CourseRequestInput): Promise<CourseRequest>;
  listMyCourseRequests(): Promise<CourseRequest[]>;

  // Explainer videos: the YouTube id an administrator recorded for each video (by script id)
  listVideoLinks(): Promise<Record<string, string>>;
  /** Administrators: record a video's YouTube id, or remove it with null. */
  adminSetVideoLink(videoId: string, youtubeId: string | null): Promise<void>;
}
