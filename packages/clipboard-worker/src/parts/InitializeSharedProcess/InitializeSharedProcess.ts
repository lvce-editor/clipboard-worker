import * as ClipBoardProcess from '../ClipBoardProcess/ClipBoardProcess.ts'
import { createClipBoardProcessRpc } from '../CreateClipBoardProcessRpc/CreateClipBoardProcessRpc.ts'
import * as PlatformType from '../PlatformType/PlatformType.ts'

const clipboardProcessEnabled = true

export const initializeSharedProcess = async (platform: number): Promise<void> => {
  if (!clipboardProcessEnabled || platform === PlatformType.Web) {
    return
  }
  const rpc = await createClipBoardProcessRpc(platform)
  ClipBoardProcess.set(rpc)
}
