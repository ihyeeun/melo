import type { AppApiError } from "@/shared/api/apiClient";

export interface UseMutationCallback<TError = AppApiError, TData = void> {
  onSuccess?: (data: TData) => void;
  onError?: (error: TError) => void;
  onMutate?: () => void; //요청이 발송 되었을 때
  onSettled?: () => void; //요청이 종료 되었을 때
}
