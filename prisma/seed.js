const prisma = require('../src/lib/prisma');
const bcrypt = require('bcrypt');

async function main() {
  for (let i = 1; i <= 5; i++) {
    const user = await prisma.user.create({
      data: {
        username: `user${i}`,
        email: `user${i}@mail.com`,
        password: await bcrypt.hash('123456', 10)
      }
    });

    for (let j = 1; j <= 3; j++) {
      await prisma.video.create({
        data: {
          title: `Video ${j}`,
          url: "video.mp4",
          userId: user.id
        }
      });
    }
  }
}

main();