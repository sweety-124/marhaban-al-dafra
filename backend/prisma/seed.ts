import { PrismaClient, RoleName, ApprovalStatus } from '@prisma/client'
const prisma=new PrismaClient()
async function main(){
  const admin=await prisma.user.upsert({where:{email:'admin@dhafra.demo'},update:{},create:{email:'admin@dhafra.demo',password:'$2b$12$replaceWithBcryptHash',name:'Demonstration Administrator',role:RoleName.ADMIN}})
  const categories=['Dates and Honey','Perfumes and Oud','Handicrafts','Traditional Food','Farms and Experiences','Local Shops']
  for(const name of categories) await prisma.category.upsert({where:{name},update:{},create:{name}})
  console.log(`Seeded demonstration administrator ${admin.email}`)
}
main().finally(()=>prisma.$disconnect())
