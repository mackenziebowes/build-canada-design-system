import { styles } from "./styles.ts";

type DataExport = {
	location: string
	content: () => string
};

const data: DataExport[] = [...styles];
export { data };