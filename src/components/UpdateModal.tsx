import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Download,
  RefreshCw,
  RotateCw,
  Sparkles,
  X,
} from 'lucide-react';
import { useWorkspaceStore } from '../store/workspaceStore';
import { ModalDialog } from './ModalDialog';

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(1)} MB`;
}

function formatReleaseDate(dateStr?: string): string | null {
  if (!dateStr) return null;
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export const UpdateModal: React.FC = () => {
  const {
    isUpdateModalOpen,
    setUpdateModalOpen,
    updatePhase,
    availableUpdate,
    updateProgress,
    updateError,
    appVersionInfo,
    checkForUpdates,
    installAvailableUpdate,
    relaunchToApplyUpdate,
  } = useWorkspaceStore();

  const isDownloading = updatePhase === 'downloading';
  const currentVersion = availableUpdate?.currentVersion ?? appVersionInfo?.version ?? null;
  const formattedDate = formatReleaseDate(availableUpdate?.date);

  const handleClose = () => {
    if (isDownloading) return;
    setUpdateModalOpen(false);
  };

  return (
    <ModalDialog
      isOpen={isUpdateModalOpen}
      onClose={handleClose}
      labelledBy="update-dialog-title"
      dismissible={!isDownloading}
    >
      <div className="w-[min(92vw,30rem)] bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-xl shadow-2xl border border-gray-200/90 dark:border-gray-800 overflow-hidden text-gray-900 dark:text-gray-100">
        <div className="relative px-6 pt-5 pb-4 border-b border-gray-200/80 dark:border-gray-800/80 bg-gradient-to-b from-gray-50/90 to-white dark:from-gray-800/50 dark:to-gray-900">
          <button
            type="button"
            onClick={handleClose}
            disabled={isDownloading}
            aria-label="Close Updates dialog"
            className="absolute top-3.5 right-3.5 p-1.5 rounded-md text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-200/60 dark:hover:bg-gray-800 disabled:opacity-40 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-blue-50 text-blue-600 border border-blue-200/80 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/80 shrink-0">
              {updatePhase === 'up-to-date' || updatePhase === 'ready' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              ) : updatePhase === 'error' ? (
                <AlertTriangle className="w-5 h-5 text-rose-500" />
              ) : updatePhase === 'available' ? (
                <Sparkles className="w-5 h-5 text-blue-500" />
              ) : (
                <RefreshCw
                  className={`w-5 h-5 text-blue-500 ${
                    updatePhase === 'checking' || isDownloading ? 'animate-spin' : ''
                  }`}
                />
              )}
            </div>
            <div className="min-w-0 pr-6">
              <h2
                id="update-dialog-title"
                className="text-base font-semibold tracking-tight text-gray-900 dark:text-white"
              >
                {updatePhase === 'checking'
                  ? 'Checking for Updates…'
                  : updatePhase === 'up-to-date'
                    ? "You're Up to Date"
                    : updatePhase === 'available'
                      ? 'Update Available'
                      : updatePhase === 'downloading'
                        ? 'Downloading Update…'
                        : updatePhase === 'ready'
                          ? 'Update Ready to Install'
                          : updatePhase === 'error'
                            ? 'Update Check Failed'
                            : 'Software Updates'}
              </h2>
              <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                Mainline Apple Silicon updates via GitHub Releases
              </p>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 space-y-3">
          {updatePhase === 'checking' && (
            <div className="flex items-center space-x-3 py-4 text-xs text-gray-600 dark:text-gray-300">
              <RefreshCw className="w-4 h-4 animate-spin text-blue-500 shrink-0" />
              <span>Contacting GitHub Releases for the latest signed version…</span>
            </div>
          )}

          {updatePhase === 'up-to-date' && (
            <div className="py-2 space-y-2">
              <p className="text-xs text-gray-600 dark:text-gray-300">
                Mainline
                {currentVersion ? (
                  <>
                    {' '}
                    <span className="font-mono font-semibold text-gray-900 dark:text-white">
                      v{currentVersion}
                    </span>
                  </>
                ) : null}{' '}
                is currently the newest version available.
              </p>
            </div>
          )}

          {updatePhase === 'available' && availableUpdate && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 rounded-lg border border-gray-200/80 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-950/60 px-3 py-2">
                <div className="flex items-center space-x-2 text-xs font-mono">
                  {currentVersion && (
                    <>
                      <span className="px-2 py-0.5 rounded-full bg-gray-200/80 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                        v{currentVersion}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-gray-400" />
                    </>
                  )}
                  <span className="px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold">
                    v{availableUpdate.version}
                  </span>
                </div>
                {formattedDate && (
                  <span className="text-[11px] text-gray-400 shrink-0">{formattedDate}</span>
                )}
              </div>

              {availableUpdate.body && availableUpdate.body.trim().length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Release Notes
                  </div>
                  <div className="max-h-52 overflow-y-auto rounded-lg border border-gray-200/80 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-950/60 p-3 text-xs text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
                    {availableUpdate.body.trim()}
                  </div>
                </div>
              )}
            </div>
          )}

          {updatePhase === 'downloading' && (
            <div className="space-y-2.5 py-2">
              <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-300">
                <span>
                  {availableUpdate
                    ? `Downloading Mainline v${availableUpdate.version}…`
                    : 'Downloading update package…'}
                </span>
                {updateProgress.percent !== null && (
                  <span className="font-mono font-semibold tabular-nums">
                    {updateProgress.percent}%
                  </span>
                )}
              </div>
              <div className="h-2 w-full rounded-full bg-gray-200/80 dark:bg-gray-800 overflow-hidden">
                {updateProgress.percent !== null ? (
                  <div
                    className="h-full bg-blue-600 transition-all duration-150 ease-out rounded-full"
                    style={{ width: `${updateProgress.percent}%` }}
                  />
                ) : (
                  <div className="h-full w-2/3 bg-blue-500/80 animate-pulse rounded-full" />
                )}
              </div>
              <div className="text-[11px] text-gray-500 dark:text-gray-400 tabular-nums">
                {updateProgress.totalBytes
                  ? `${formatBytes(updateProgress.downloadedBytes)} / ${formatBytes(updateProgress.totalBytes)}`
                  : `${formatBytes(updateProgress.downloadedBytes)} downloaded`}
              </div>
            </div>
          )}

          {updatePhase === 'ready' && (
            <div className="py-2 space-y-1.5 text-xs text-gray-600 dark:text-gray-300">
              <p>
                {availableUpdate ? (
                  <>
                    Mainline{' '}
                    <span className="font-mono font-semibold text-gray-900 dark:text-white">
                      v{availableUpdate.version}
                    </span>{' '}
                    has been verified and installed.
                  </>
                ) : (
                  'The update has been verified and installed.'
                )}
              </p>
              <p className="text-gray-500 dark:text-gray-400">
                Restart Mainline now to start using the new version.
              </p>
            </div>
          )}

          {updatePhase === 'error' && (
            <div className="rounded-lg border border-rose-200 dark:border-rose-800/80 bg-rose-50/80 dark:bg-rose-950/50 p-3 text-xs text-rose-700 dark:text-rose-200 leading-relaxed">
              {updateError ?? 'An unexpected error occurred while updating Mainline.'}
            </div>
          )}
        </div>

        <div className="px-6 py-3.5 bg-gray-50/80 dark:bg-gray-900/80 border-t border-gray-200/80 dark:border-gray-800/80 flex items-center justify-end space-x-2">
          {updatePhase === 'checking' && (
            <button
              type="button"
              onClick={handleClose}
              className="px-3.5 py-1.5 rounded-md text-xs font-medium bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              Close
            </button>
          )}

          {updatePhase === 'up-to-date' && (
            <>
              <button
                type="button"
                onClick={() => void checkForUpdates({ silent: false })}
                className="inline-flex items-center px-3 py-1.5 rounded-md text-xs font-medium bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
                Check Again
              </button>
              <button
                type="button"
                autoFocus
                onClick={handleClose}
                className="px-4 py-1.5 rounded-md text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-colors"
              >
                Close
              </button>
            </>
          )}

          {updatePhase === 'available' && (
            <>
              <button
                type="button"
                onClick={handleClose}
                className="px-3.5 py-1.5 rounded-md text-xs font-medium bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                Later
              </button>
              <button
                type="button"
                autoFocus
                onClick={() => void installAvailableUpdate()}
                className="inline-flex items-center px-4 py-1.5 rounded-md text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-colors"
              >
                <Download className="w-3.5 h-3.5 mr-1.5" />
                Download &amp; Install
              </button>
            </>
          )}

          {updatePhase === 'downloading' && (
            <button
              type="button"
              disabled
              className="inline-flex items-center px-4 py-1.5 rounded-md text-xs font-medium bg-blue-600/70 text-white cursor-not-allowed"
            >
              <RefreshCw className="w-3.5 h-3.5 mr-1.5 animate-spin" />
              Installing…
            </button>
          )}

          {updatePhase === 'ready' && (
            <>
              <button
                type="button"
                onClick={handleClose}
                className="px-3.5 py-1.5 rounded-md text-xs font-medium bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                Restart Later
              </button>
              <button
                type="button"
                autoFocus
                onClick={() => void relaunchToApplyUpdate()}
                className="inline-flex items-center px-4 py-1.5 rounded-md text-xs font-medium bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-colors"
              >
                <RotateCw className="w-3.5 h-3.5 mr-1.5" />
                Restart Now
              </button>
            </>
          )}

          {updatePhase === 'error' && (
            <>
              <button
                type="button"
                onClick={handleClose}
                className="px-3.5 py-1.5 rounded-md text-xs font-medium bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                Close
              </button>
              <button
                type="button"
                autoFocus
                onClick={() => void checkForUpdates({ silent: false })}
                className="inline-flex items-center px-4 py-1.5 rounded-md text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
                Try Again
              </button>
            </>
          )}

          {updatePhase === 'idle' && (
            <>
              <button
                type="button"
                onClick={handleClose}
                className="px-3.5 py-1.5 rounded-md text-xs font-medium bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                Close
              </button>
              <button
                type="button"
                autoFocus
                onClick={() => void checkForUpdates({ silent: false })}
                className="inline-flex items-center px-4 py-1.5 rounded-md text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
                Check for Updates
              </button>
            </>
          )}
        </div>
      </div>
    </ModalDialog>
  );
};
