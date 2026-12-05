import { useOfflineStore } from '../stores/useOfflineStore';
import { useSettingsStore } from '../stores/useSettingsStore';
import AppUpdate from './AppUpdate';

const coreMessages = {
  idle: '교재·단어장은 처음 사용할 때 자동 저장해요.',
  preparing: '전권 교재·단어장을 자동 저장하고 있어요.',
  error: '교재 자동 저장을 마치지 못했어요. 연결 후 다시 시도해 주세요.',
  unsupported: '이 브라우저에서는 오프라인 자동 저장을 사용할 수 없어요.',
};

const audioMessages = {
  idle: '녹음 음원 저장을 준비하고 있어요.',
  checking: '녹음 음원 목록을 확인하고 있어요…',
  downloading: '녹음 음원을 저장하고 있어요. 앱을 열어 두세요.',
  ready: '교재·단어장·녹음 음원이 모두 저장됐어요.',
  paused: '녹음 음원 저장이 대기 중이에요.',
  offline: '인터넷에 연결되면 녹음 음원 저장을 이어가요.',
  wifi: 'Wi-Fi에 연결되면 녹음 음원을 이어서 저장해요.',
  unavailable: '내려받을 녹음 음원이 아직 준비되지 않았어요.',
  error: '일부 음원을 저장하지 못했어요. 남은 음원을 다시 받을 수 있어요.',
};

export default function OfflineStatus({ compact = false }: { compact?: boolean }) {
  const s = useOfflineStore();
  const { voiceMode, autoDownload, setAutoDownload } = useSettingsStore();
  const recorded = voiceMode === 'recorded';
  const coreReady = s.core === 'ready';
  const audioPending = recorded && s.audio !== 'ready';
  const showStatus = !compact || (coreReady ? audioPending : recorded || s.core === 'preparing' || s.core === 'error');
  const showUpdate = compact && s.updateReady;
  if (!showStatus && !s.playbackError && !showUpdate) return null;

  const checking = recorded && autoDownload && (s.core === 'idle' || s.core === 'preparing'
    || (coreReady && (s.audio === 'idle' || s.audio === 'checking')));
  const showProgress = coreReady && audioPending && !checking && s.done < s.total;
  const canRetry = coreReady && recorded && (s.audio === 'error' || s.audio === 'unavailable');
  const canPause = coreReady && recorded && (s.audio === 'downloading' || s.audio === 'checking');
  const canResume = coreReady && audioPending && !autoDownload && !canRetry && !canPause;
  const retryAudio = () => {
    setAutoDownload(true);
    void import('../lib/pwa').then((module) => module.resumeOfflineDownload());
  };

  const message = s.core !== 'ready' ? coreMessages[s.core]
    : !recorded ? '교재·단어장 저장 완료. 기기 음성을 사용하고 있어요.'
      : !autoDownload && (s.audio === 'idle' || s.audio === 'paused') ? '녹음 음원 저장이 일시 중지됐어요.'
        : s.audio === 'error' && !s.total ? '녹음 음원 목록을 확인하지 못했어요.'
          : audioMessages[s.audio];

  return (
    <div className={`text-sm ${compact ? 'mx-4 mt-2 rounded-xl border border-brand-200 bg-brand-50 p-3' : 'space-y-2'}`}>
      {showStatus && <p role="status">{message}</p>}
      {s.playbackError && <div className="mt-1 text-amber-800">
        <p role="alert">{s.playbackError}</p>
        <button type="button" aria-label="음성 안내 닫기" className="mt-1 text-xs underline" onClick={() => useOfflineStore.setState({ playbackError: null })}>닫기</button>
      </div>}
      {checking && <progress aria-label="녹음 음원 저장 준비 중" className="mt-1 h-2 w-full accent-brand" />}
      {showProgress && <>
        <p className="mt-1 text-xs text-slate-600">음원 {s.done.toLocaleString()}/{s.total.toLocaleString()}개 저장됨{s.failed ? ` · 실패 ${s.failed}개` : ''}</p>
        <progress aria-label="음원 저장 진행률" value={s.done} max={s.total} className="mt-1 h-2 w-full accent-brand" />
      </>}
      {(s.core === 'error' || canRetry || canResume || canPause) && (
        <div className="mt-2 flex flex-wrap gap-3 text-xs text-brand">
          {s.core === 'error' && <button type="button" onClick={() => void import('../lib/pwa').then((module) => module.retryOfflineSetup())}>교재 다시 저장</button>}
          {canRetry && <button type="button" onClick={retryAudio}>{s.total ? '남은 음원 다시 받기' : '음원 목록 다시 확인'}</button>}
          {canResume && <button type="button" onClick={retryAudio}>{s.done > 0 ? '음원 저장 이어가기' : '음원 저장 시작'}</button>}
          {canPause && <button type="button" onClick={() => setAutoDownload(false)}>저장 일시 중지</button>}
        </div>
      )}
      {showUpdate && <div className="mt-2"><AppUpdate compact /></div>}
    </div>
  );
}
