export type AboutProcessStepKey =
  | 'listen'
  | 'insight'
  | 'define'
  | 'bringToLife'
  | 'launch'
  | 'learn'

export type AboutDiagramArmIndex = 0 | 1 | 2
export type AboutDiagramPosition = 'spine' | 'tip'

export interface AboutProcessNode {
  id: string
  armIndex: AboutDiagramArmIndex
  position: AboutDiagramPosition
  i18nKey: AboutProcessStepKey
}

export interface AboutData {
  processNodes: AboutProcessNode[]
}

export interface RawAboutProcessNodeDto {
  id: string
  arm_index: AboutDiagramArmIndex
  position: AboutDiagramPosition
  i18n_key: AboutProcessStepKey
}

export interface RawAboutPayloadDto {
  process_nodes: RawAboutProcessNodeDto[]
}
