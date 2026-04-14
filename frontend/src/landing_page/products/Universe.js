import React from "react";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1>The Zerodha Universe</h1>
        <p className="fs-5">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
        <div className="col-4 p-3 mt-5">
          {/* since we are using props we wont use "" in img src */}
          <img src="media/images/zerodhaFundhouse.png" />
          <p className="text-small text-muted">Asset management venture</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/images/sensibullLogo.svg" style={{width : "90%",height : "110px"}} />
          <p className="text-small text-muted">Options trading platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/images/tijoriLogo.svg" alt="tijori" style={{width : "90%",height : "110px"}}/>
          <p className="text-small text-muted"> Investment research platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          {/* since we are using props we wont use "" in img src */}
          <img src="media/images/streakLogo.png" style={{width : "90%",height : "110px"}}/>
          <p className="text-small text-muted">Create and backtest strategies</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/images/smallcaseLogo.png" style={{width : "90%",height : "110px" }} />
          <p className="text-small text-muted">Thematic investment platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/images/dittoLogo.png" style={{width : "90%",height : "110px"}}/>
          <p className="text-small text-muted">Advice on Life & Health insurance</p>
        </div>
        <button className='p-2 btn btn-primary fs-5 mb-5 mt-5' style={{width:"20%",margin : "0 auto"}}>Sign up Now</button>
      </div>
    </div>
  );
}

export default Universe;
