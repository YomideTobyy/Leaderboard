"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.useGlobalPipes(new common_1.ValidationPipe({ whitelist: true, transform: true }));
    await app.listen(3001);
}
bootstrap()
    .then(() => console.log('Server is running on http://localhost:3001'))
    .catch((error) => console.error('Error starting server:', error));
//# sourceMappingURL=main.js.map