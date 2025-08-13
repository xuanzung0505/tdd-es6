import sinon from "sinon";
import services from "./services";
import request from "supertest";
import { expect } from "chai";
import { fakeUsers, fakeError, notExistUsername } from "./fakeData";
import { app } from "./server";

describe("GET /user/:username", () => {
  it("send the correct response", async () => {
    const stub = sinon
      .stub(services, "getUserByUsername")
      .resolves(fakeUsers[0]);
    await request(app)
      .get("/users/abc")
      .expect(200)
      .expect("Content-Type", /json/)
      .expect(fakeUsers[0]);
    expect(stub.getCall(0).args[0]).to.equal("abc");

    stub.restore();
  });

  it("send the correct response when theres an error", async () => {
    const stub = sinon.stub(services, "getUserByUsername").throws(fakeError);
    await request(app)
      .get("/users/abc")
      .expect(500)
      .expect("Content-Type", /json/)
      .expect(fakeError);

    stub.restore();
  });

  it("send the correct response when user not exist", async () => {
    const stub = sinon.stub(services, "getUserByUsername").resolves(null);
    await request(app).get(`/users/${notExistUsername}`).expect(404);

    stub.restore();
  });
});
