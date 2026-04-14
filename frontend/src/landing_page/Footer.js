import React from "react";

function Footer() {
  return (
    <footer style={{backgroundColor:"rgb(250, 250, 250)"}}>
        <hr />
    <div className="container   mt-5">
      <div className="row align-items-start mt-5">
        <div className="col">
          <img
            src="media/images/logo.svg"
            style={{ width: "60%" }}
            alt="logo"
          />
          <p className="mt-4 text-muted  fs-5">
            © 2010 - 2026, Zerodha Broking Ltd.<br/> All rights reserved.
          </p>
        </div>
        <div className="col">
          <p className="fs-4">Company</p>
          <a href="" style={{textDecoration : "none"}} className="text-muted  fs-5">About</a>
          <br />
          <a href="" style={{textDecoration : "none"}} className="text-muted  fs-5">Products</a>
          <br />
          <a href="" style={{textDecoration : "none"}} className="text-muted  fs-5">Pricing</a>
          <br />
          <a href="" style={{textDecoration : "none"}} className="text-muted  fs-5">Referral programme</a>
          <br />
          <a href="" style={{textDecoration : "none"}} className="text-muted  fs-5">Carees</a>
          <br />
          <a href="" style={{textDecoration : "none"}} className="text-muted  fs-5">Zerodha.tech</a>
          <br />
          <a href="" style={{textDecoration : "none"}} className="text-muted  fs-5">Press & Media</a>
          <br />
          <a href="" style={{textDecoration : "none"}} className="text-muted  fs-5">Zerodha cares</a>
          <br />
        </div>
        <div className="col">
          <p className="fs-4">Support</p>
          <a href="" style={{textDecoration : "none"}} className="text-muted fs-5">Contact</a>
          <br />
          <a href="" style={{textDecoration : "none"}} className="text-muted fs-5">Support portal</a>
          <br />
          <a href="" style={{textDecoration : "none"}} className="text-muted fs-5">Z-Connect blog</a>
          <br />
          <a href="" style={{textDecoration : "none"}} className="text-muted fs-5">List of charges</a>
          <br />
          <a href="" style={{textDecoration : "none"}} className="text-muted fs-5">Downloads and resources</a>
          <br />
        </div>
        <div className="col">
          <p className="fs-4">Account</p>
          <a href="" style={{textDecoration : "none"}} className="text-muted fs-5">Open an account</a>
          <br />
          <a href="" style={{textDecoration : "none"}} className="text-muted fs-5">Fund transfer</a>
          <br />
          <a href="" style={{textDecoration : "none"}} className="text-muted fs-5">60 day challenge</a>
          <br />
        </div>
      </div>
      <div className="mt-5 text-small text-muted">
        <p>
          Zerodha Broking Ltd.: Member of NSE, BSE, MCX & MSEI – SEBI
          Registration no.: INZ000031633 CDSL/NSDL: Depository services through
          Zerodha Broking Ltd. – SEBI Registration no.: IN-DP-431-2019
          Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars
          Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru -
          560078, Karnataka, India. For any complaints pertaining to securities
          broking please write to complaints@zerodha.com, for DP related to
          dp@zerodha.com. Please ensure you carefully read the Risk Disclosure
          Document as prescribed by SEBI | ICF{" "}
        </p>
        <p>
          Procedure to file a complaint on SEBI SCORES: Register on SCORES
          portal. Mandatory details for filing complaints on SCORES: Name, PAN,
          Address, Mobile Number, E-mail ID. Benefits: Effective Communication,
          Speedy redressal of the grievances{" "}
        </p>{" "}
        <p>Smart Online Dispute Resolution | Grievances Redressal Mechanism</p>
        <p>
          Investments in securities market are subject to market risks; read all
          the related documents carefully before investing.
        </p>
        <p>
          {" "}
          Attention investors: 1) Stock brokers can accept securities as margins
          from clients only by way of pledge in the depository system w.e.f
          September 01, 2020. 2) Update your e-mail and phone number with your
          stock broker / depository participant and receive OTP directly from
          depository on your e-mail and/or mobile number to create pledge. 3)
          Check your securities / MF / bonds in the consolidated account
          statement issued by NSDL/CDSL every month.
        </p>
        <p> India's largest broker based on networth as per NSE.</p>
        <p>
          {" "}
          "Prevent unauthorised transactions in your account. Update your mobile
          numbers/email IDs with your stock brokers. Receive information of your
          transactions directly from Exchange on your mobile/email at the end of
          the day. Issued in the interest of investors. KYC is one time exercise
          while dealing in securities markets - once KYC is done through a SEBI
          registered intermediary (broker, DP, Mutual Fund etc.), you need not
          undergo the same process again when you approach another
          intermediary." Dear Investor, if you are subscribing to an IPO, there
          is no need to issue a cheque. Please write the Bank account number and
          sign the IPO application form to authorize your bank to make payment
          in case of allotment. In case of non allotment the funds will remain
          in your bank account. As a business we don't give stock tips, and have
          not authorized anyone to trade on behalf of others. If you find anyone
          claiming to be part of Zerodha and offering such services, please
          create a ticket here.
        </p>
        <p>
          *Customers availing insurance advisory services offered by Ditto
          (Tacterial Consulting Private Limited | IRDAI Registered Corporate
          Agent (Composite) License No CA0738) will not have access to the
          exchange investor grievance redressal forum, SEBI SCORES/ODR, or
          arbitration mechanism for such products.
        </p>
        <p>
          {" "}
          Fixed deposit products offered on this platform are third-party
          products (TPP) and are not Exchange traded products. Zerodha Broking
          Limited (SEBI Registration No.: INZ000031633) is acting solely as a
          distributor for these products. Any disputes arising with respect to
          such distribution activity will not have access to SEBI SCORES/ODR,
          Exchange Investor Grievance Redressal Forum, or Arbitration mechanism.
          Fixed deposits are regulated by the Reserve Bank of India (RBI).
        </p>
      </div>
    </div>
    </footer>
  );
}

export default Footer;
