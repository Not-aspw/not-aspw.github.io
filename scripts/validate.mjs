// 管理データの検証のみを行う: npm run validate
import { loadData } from './lib/data.mjs';
import { validate, report } from './lib/validate.mjs';

const result = validate(loadData());
report(result);
process.exit(result.errors.length ? 1 : 0);
