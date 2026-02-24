import { useDashboardStore } from './store/useDashboardStore';
import { Sidebar } from './components/Sidebar';
import { MainContent } from './components/MainContent';
import { ActivityStream } from './components/ActivityStream';
import { MirroringPopup } from './components/MirroringPopup';
import { TEACHER_NAME } from './data/mock';
import './index.css';

function App() {
  const {
    classes,
    selectedClassId,
    setSelectedClassId,
    students,
    activityLogs,
    mirroring,
    examPhase,
    examRemainingSeconds,
    violationStudentIds,
    displayRecordingSeconds,
    requestMirroring,
    approveMirroring,
    closeMirroring,
    startExamMode,
    triggerViolation,
    isStagnant,
  } = useDashboardStore();

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex flex-1 min-h-0">
        <Sidebar
          classes={classes}
          selectedClassId={selectedClassId}
          onSelectClass={setSelectedClassId}
          teacherName={TEACHER_NAME}
        />
        <MainContent
          students={students}
          examPhase={examPhase}
          examRemainingSeconds={examRemainingSeconds}
          violationStudentIds={violationStudentIds}
          displayRecordingSeconds={displayRecordingSeconds}
          onStartExam={startExamMode}
          onTriggerViolation={triggerViolation}
          onRequestMirror={requestMirroring}
          isStagnant={isStagnant}
        />
        <ActivityStream logs={activityLogs} />
      </div>
      <MirroringPopup
        mirroring={mirroring}
        onApprove={approveMirroring}
        onReject={closeMirroring}
        onCloseDesktop={closeMirroring}
      />
    </div>
  );
}

export default App;
