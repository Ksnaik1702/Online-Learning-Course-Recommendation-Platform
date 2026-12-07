import {CoreService} from "./core.service";
describe("CoreService input guards",()=>{
 const service=new CoreService({} as any,{} as any);
 it("rejects registration without a valid password before database access",async()=>{await expect(service.register({email:"learner@example.com",password:"short"})).rejects.toThrow("8+ chars")});
 it("rejects unknown interaction events",async()=>{await expect(service.event("u1","c1","unknown_event")).rejects.toThrow("Unknown event")});
});
