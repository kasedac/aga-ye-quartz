import type { QuartzTransformerPlugin } from "@quartz-community/types"

export interface HugoDateOptions {}

declare const HugoDate: QuartzTransformerPlugin<Partial<HugoDateOptions>>
export { HugoDate }
export default HugoDate
