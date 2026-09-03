import { TestBed } from "@angular/core/testing";
import { CalcService } from "./calc.service"
import { SharedService } from "./services/shared.service";

// TEST CASE TO CHAECK IF THE VALUES ARE GETTING MULTIPLIED OR NOT
describe("CalcService", () => {

  let shared: SharedService;
  let calc: CalcService;

  beforeEach(() => {
    console.log("Before Each called");
    // shared = new SharedService();
    // calc = new CalcService(shared);
    TestBed.configureTestingModule({
      providers: [CalcService, SharedService]
    });
    shared = TestBed.inject(SharedService);
    calc = TestBed.inject(CalcService);
  });

  it("should multiply two numbers", () => {
    // const shared = new SharedService();
    // const calc = new CalcService(shared);
    const result = calc.multiply(4,6);
    expect(result).toBe(24);
  });

  it("should add two numbers", () => {
    // const shared = new SharedService();
    // const calc = new CalcService(shared);
    const result = calc.add(4,6);
    expect(result).toBe(10);
  });

  // TEST CASE TO CEHCK IF THE mySharedFunction IS GETTING CALLED OR NOT
  it("should call mySharedFunction", () => {
    // ACTUAL SERVICE
    // const shared = new SharedService();
    // MOCK SERVICE

    // const shared = jasmine.createSpyObj("SharedService", ["mySharedFunction"]);
    // const calc = new CalcService(shared);
    // spyOn() CALLS A FUNCTION, WITHOUT ACTUALLY CALLING A FUNCTION
    // spyOn(shared, "mySharedFunction")
    // USING .and.callThrough() WITH spyOn() ACTUALLY CALLS A FUNCTION
    // spyOn(shared, "mySharedFunction").and.callThrough();
    // const result = calc.multiply(4,6);    
    // expect(shared.mySharedFunction).toHaveBeenCalled();
  });
})