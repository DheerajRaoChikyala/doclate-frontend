import clsx from "clsx";
import svgPaths from "./svg-syyo47tq1s";
import imgImageUserProfile from "figma:asset/10cf3de91445cd19a11a7b2bff5084ec289f5b37.png";
type Input1Props = {
  additionalClassNames?: string;
};

function Input1({ children, additionalClassNames = "" }: React.PropsWithChildren<Input1Props>) {
  return (
    <div className={clsx("relative shrink-0", additionalClassNames)}>
      <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit]">
        <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
          {children}
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.1px] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function InputSmall({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="content-stretch flex flex-col gap-[1.6px] items-start relative shrink-0">
      <Input1 additionalClassNames="bg-white">{children}</Input1>
    </div>
  );
}

function Input({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.1px] border-solid inset-0 pointer-events-none" />
      <InputSmall>{children}</InputSmall>
    </div>
  );
}
type Wrapper1Props = {
  text: string;
  text1: string;
  text2: string;
  text3: string;
  additionalClassNames?: string;
};

function Wrapper1({ text, text1, text2, children, text3, additionalClassNames = "" }: React.PropsWithChildren<Wrapper1Props>) {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start p-[1.2px] relative rounded-[4px] shrink-0 w-[92.2px]">
      <div className="content-stretch flex flex-col gap-[1.2px] items-start relative shrink-0 w-full">
        <Text3 text="We," />
        <Helper7 text="Account No." text1="with your branch." />
      </div>
      <div className="content-stretch flex flex-col gap-[0.8px] items-start relative shrink-0 w-full">
        <div className="content-stretch flex gap-[0.8px] items-center relative shrink-0 w-full">
          <p className="font-['Inter:Medium',sans-serif] font-medium leading-[3.2px] not-italic relative shrink-0 text-[2.4px] text-black tracking-[0.012px] whitespace-nowrap">{text}</p>
          <Input additionalClassNames={additionalClassNames}>
            <div className={clsx("content-stretch flex items-start relative shrink-0", additionalClassNames)}>
              <p className="font-['Inter:Medium',sans-serif] font-medium leading-[3.2px] not-italic relative shrink-0 text-[#6366f1] text-[2.4px] tracking-[0.012px] whitespace-nowrap">{text}</p>
            </div>
          </Input>
        </div>
        <p className="font-['Inter:Medium','Noto_Sans:Medium',sans-serif] font-medium leading-[3.2px] not-italic relative shrink-0 text-[2.4px] text-black tracking-[0.012px] w-full">{`engaged in providing technology and consulting services. `}</p>
      </div>
      <div className="content-stretch flex flex-col font-medium gap-[0.8px] items-start not-italic relative shrink-0 text-black w-full">
        <div className="content-stretch flex items-start relative shrink-0 whitespace-nowrap">
          <p className="font-['Inter:Medium','Noto_Sans:Medium',sans-serif] leading-[3.2px] relative shrink-0 text-[2.4px] tracking-[0.012px]">{`We request you to kindly provide us with a detailed account statement `}</p>
          <p className="font-['Inter:Medium',sans-serif] leading-[3.173px] relative shrink-0 text-[2px] tracking-[0.01px]">{text1}</p>
        </div>
        <p className="font-['Inter:Medium','Noto_Sans:Medium',sans-serif] leading-[3.2px] min-w-full relative shrink-0 text-[2.4px] tracking-[0.012px] w-[min-content]">{`for the period from 01 April 2025 to 31 March 2026 , for audit and statutory compliance purposes. `}</p>
      </div>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[3.2px] not-italic relative shrink-0 text-[2.4px] text-black tracking-[0.012px] w-full">{text2}</p>
    </div>
  );
}
type Helper7Props = {
  text: string;
  text1: string;
  additionalClassNames?: string;
};

function Helper7({ text, text1, additionalClassNames = "" }: Helper7Props) {
  return (
    <div className="content-stretch flex gap-[1.6px] items-center relative shrink-0 w-full">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[3.2px] not-italic relative shrink-0 text-[2.4px] text-black tracking-[0.012px] whitespace-nowrap">{text}</p>
      <Input>
        <PlaceholderText text="Enter your bank account number" additionalClassNames="px-[0.8px] py-[0.4px]" />
      </Input>
      <p className="font-['Inter:Medium','Noto_Sans:Medium',sans-serif] font-medium leading-[3.2px] not-italic relative shrink-0 text-[2.4px] text-black tracking-[0.012px] whitespace-nowrap">{text1}</p>
    </div>
  );
}
type Text3Props = {
  text: string;
  additionalClassNames?: string;
};

function Text3({ text, additionalClassNames = "" }: Text3Props) {
  return (
    <div className="content-stretch flex gap-[0.8px] items-center relative shrink-0 w-full">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[3.2px] not-italic relative shrink-0 text-[2.4px] text-black tracking-[0.012px] whitespace-nowrap">{text}</p>
      <Input>
        <PlaceholderText text="Aiyug Technologies Private Limited" additionalClassNames="px-[0.8px] py-[0.4px]" />
      </Input>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[3.2px] not-italic relative shrink-0 text-[2.4px] text-black tracking-[0.012px] whitespace-nowrap">{`, are maintaining a Current Account `}</p>
    </div>
  );
}
type NavPanelForCreditNoteText2Props = {
  text: string;
};

function NavPanelForCreditNoteText2({ text }: NavPanelForCreditNoteText2Props) {
  return (
    <div className="relative rounded-[4px] shrink-0 w-full">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[1.2px] relative w-full">
          <p className="flex-[1_0_0] font-['Inter:Bold',sans-serif] font-bold leading-[3.2px] min-h-px min-w-px not-italic relative text-[2.4px] text-black tracking-[0.012px]">{text}</p>
        </div>
      </div>
    </div>
  );
}
type NavPanelForCreditNoteText1Props = {
  text: string;
};

function NavPanelForCreditNoteText1({ text }: NavPanelForCreditNoteText1Props) {
  return (
    <div className="relative rounded-[4px] shrink-0 w-full">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[1.2px] relative w-full">
          <p className="flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium leading-[0] min-h-px min-w-px not-italic relative text-[0px] text-black tracking-[0.012px]">
            <span className="font-['Inter:Bold',sans-serif] font-bold leading-[16px] text-[12px] tracking-[0.06px]">{text}</span>
            <span className="leading-[3.2px] text-[2.4px]">{` Request for Account Statement`}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function Component1() {
  return (
    <div className="relative rounded-[4px] shrink-0">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex gap-[1.6px] items-end justify-center p-[1.2px] relative">
          <div className="content-stretch flex flex-col gap-[0.8px] items-start justify-center relative shrink-0 w-[43px]">
            <p className="font-['Inter:Medium',sans-serif] font-medium leading-[3.2px] not-italic relative shrink-0 text-[2.4px] text-black tracking-[0.012px] whitespace-nowrap">{"To,"}</p>
            <Text2 text="Bank Representative" />
            <Text2 text="Hdfc" />
            <Text2 text="Branch Name" />
            <Text2 text="Address" />
          </div>
        </div>
      </div>
    </div>
  );
}
type Text2Props = {
  text: string;
};

function Text2({ text }: Text2Props) {
  return (
    <NavPanelForCreditNoteInput>
      <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
        <div className="content-stretch flex items-start p-[1.6px] relative shrink-0" data-name="Placeholder">
          <p className="font-['Inter:Medium',sans-serif] font-medium leading-[3.2px] not-italic relative shrink-0 text-[#6b7280] text-[2.4px] tracking-[0.012px] whitespace-nowrap">{text}</p>
        </div>
      </div>
    </NavPanelForCreditNoteInput>
  );
}

function NavPanelForCreditNoteInput({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start relative w-full">
        <div className="relative shrink-0" data-name="Input">
          <div className="content-stretch flex flex-col items-start relative">
            <div className="relative shrink-0" data-name="_input-small">
              <div className="content-stretch flex flex-col gap-[1.6px] items-start relative">
                <div className="bg-white relative shrink-0 w-[530px]" data-name="Input">
                  <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] w-full">{children}</div>
                  <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.2px] border-solid inset-0 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
type Text1Props = {
  text: string;
  additionalClassNames?: string;
};

function Text1({ text, additionalClassNames = "" }: Text1Props) {
  return (
    <div className="content-stretch flex flex-col gap-[1.6px] items-start px-[1.2px] relative rounded-[4px] shrink-0 w-[92.2px]">
      <NavPanelForCreditNoteText text="Date:" text1="01-12-2025" />
      <div className="content-stretch flex gap-[0.8px] items-center relative shrink-0 w-full">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[3.2px] not-italic relative shrink-0 text-[2.4px] text-black tracking-[0.012px] whitespace-nowrap">{text}</p>
        <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Input">
          <InputSmall>
            <PlaceholderText text="BT/DOC/2026/0874" additionalClassNames="px-[0.8px] py-px" />
          </InputSmall>
        </div>
      </div>
    </div>
  );
}

function Helper6() {
  return (
    <div className="absolute inset-[-0.5px_-4999.89%]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.01 1">
        <path d="M0.5 0.5H0.51" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
type Vector4Props = {
  additionalClassNames?: string;
};

function Vector4({ additionalClassNames = "" }: Vector4Props) {
  return (
    <div className={clsx("absolute bottom-1/4 top-3/4", additionalClassNames)}>
      <Helper6 />
    </div>
  );
}
type Vector3Props = {
  additionalClassNames?: string;
};

function Vector3({ additionalClassNames = "" }: Vector3Props) {
  return (
    <div className={clsx("absolute bottom-3/4 top-[8.33%]", additionalClassNames)}>
      <div className="absolute inset-[-12.5%_-0.5px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 5">
          <path d="M0.5 0.5V4.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

function PlaceholderText({ text, additionalClassNames = "" }: PlaceholderTextProps) {
  return (
    <div className={clsx("content-stretch flex items-start relative shrink-0", additionalClassNames)}>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[3.2px] not-italic relative shrink-0 text-[#6366f1] text-[2.4px] tracking-[0.012px] whitespace-nowrap">{text}</p>
    </div>
  );
}
type NavPanelForCreditNoteTextProps = {
  text: string;
  text1: string;
};

function NavPanelForCreditNoteText({ text, children, text1 }: React.PropsWithChildren<NavPanelForCreditNoteTextProps>) {
  return (
    <div className="content-stretch flex gap-[0.8px] items-center relative shrink-0 w-full">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[3.2px] not-italic relative shrink-0 text-[2.4px] text-black tracking-[0.012px] whitespace-nowrap">{text}</p>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[22.4px]" data-name="Input">
        <div className="relative shrink-0" data-name="Input">
          <div className="content-stretch flex flex-col items-start relative">
            <div className="relative shrink-0" data-name="Input">
              <div className="content-stretch flex flex-col items-start relative">
                <div className="relative shrink-0" data-name="_input-small">
                  <div className="content-stretch flex flex-col gap-[1.6px] items-start relative">
                    <div className="bg-white relative shrink-0">
                      <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit]">
                        <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                          <PlaceholderText text={text} additionalClassNames="p-[1.6px]" />
                        </div>
                        <div className="content-stretch flex gap-[1.6px] items-center p-[1.6px] relative shrink-0" data-name="Trailing">
                          <div className="overflow-clip relative shrink-0 size-[2.8px]" data-name="calendar-days">
                            <div className="absolute inset-[16.67%_12.5%_8.33%_12.5%]" data-name="Vector">
                              <div className="absolute inset-[-2.78%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 19">
                                  <path d={svgPaths.p5055500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <Vector3 additionalClassNames="left-[66.67%] right-[33.33%]" />
                            <Vector3 additionalClassNames="left-[33.33%] right-[66.67%]" />
                            <div className="absolute inset-[41.67%_12.5%_58.33%_12.5%]" data-name="Vector">
                              <div className="absolute inset-[-0.5px_-2.78%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 1">
                                  <path d="M0.5 0.5H18.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute inset-[58.33%_66.62%_41.67%_33.33%]" data-name="Vector">
                              <Helper6 />
                            </div>
                            <div className="absolute bottom-[41.67%] left-1/2 right-[49.96%] top-[58.33%]" data-name="Vector">
                              <Helper6 />
                            </div>
                            <div className="absolute inset-[58.33%_33.29%_41.67%_66.67%]" data-name="Vector">
                              <Helper6 />
                            </div>
                            <Vector4 additionalClassNames="left-[33.33%] right-[66.62%]" />
                            <Vector4 additionalClassNames="left-1/2 right-[49.96%]" />
                            <Vector4 additionalClassNames="left-[66.67%] right-[33.29%]" />
                          </div>
                        </div>
                      </div>
                      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.2px] border-solid inset-0 pointer-events-none" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="relative shrink-0 w-[92.2px]">
      <div aria-hidden="true" className="absolute border-[#6366f1] border-b-[0.3px] border-solid inset-0 pointer-events-none" />
      <NavPanelForCreditNoteHelper text="Aiyug Beyondtax Pvt Ltd" text1="GSTIN 12ABCDE345E" text2="Mobile" text3="Email">
        <path d={svgPaths.pe1b61b0} fill="var(--fill-0, #6366F1)" id="Union" />
      </NavPanelForCreditNoteHelper>
    </div>
  );
}
type NavPanelForCreditNoteHelperProps = {
  text: string;
  text1: string;
  text2: string;
  text3: string;
};

function NavPanelForCreditNoteHelper({ text, text1, text2, text3, children }: React.PropsWithChildren<NavPanelForCreditNoteHelperProps>) {
  return (
    <div className="flex flex-row items-center size-full">
      <div className="content-stretch flex gap-[1.6px] items-center relative w-full">
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[1.04px] items-start min-h-px min-w-px relative">
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[3.2px] not-italic relative shrink-0 text-[2.4px] text-black tracking-[0.012px] whitespace-nowrap">{text}</p>
          <div className="content-stretch flex gap-[0.441px] items-start relative shrink-0">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[3.2px] not-italic relative shrink-0 text-[#6b7280] text-[2.4px] tracking-[0.012px] whitespace-pre">
              {`Floor 8 Hi-Tech City, `}
              <br aria-hidden="true" />
              {`Hyderabad,  Telangana-India, 500036`}
            </p>
          </div>
          <div className="content-stretch flex gap-[1.2px] items-start relative shrink-0">
            <div className="content-stretch flex items-center justify-center pr-[0.8px] relative shrink-0">
              <div aria-hidden="true" className="absolute border-[#6b7280] border-r-[0.1px] border-solid inset-0 pointer-events-none" />
              <p className="font-['Inter:Medium',sans-serif] font-medium leading-[3.2px] not-italic relative shrink-0 text-[2.4px] text-black tracking-[0.012px] whitespace-nowrap">{text1}</p>
            </div>
            <div className="content-stretch flex items-center justify-center px-[0.8px] relative shrink-0">
              <div aria-hidden="true" className="absolute border-[#6b7280] border-r-[0.1px] border-solid inset-0 pointer-events-none" />
              <p className="font-['Inter:Medium',sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[0px] text-[12px] tracking-[0.012px] tracking-[0.06px] whitespace-pre">
                <span className="leading-[16px] text-black">{text2}</span>
                <span className="leading-[16px]">{`  +91 9876543210`}</span>
              </p>
            </div>
            <p className="font-['Inter:Medium',sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[0px] text-[12px] tracking-[0.012px] tracking-[0.06px] whitespace-pre">
              <span className="leading-[16px] text-black">{text3}</span>
              <span className="leading-[16px]">{`  info@aiyug.com`}</span>
            </p>
          </div>
        </div>
        <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
          <div className="col-1 h-[15.8px] ml-0 mt-0 rounded-[50px] row-1 w-[14.871px]" />
          <div className="col-1 h-[8.759px] ml-[2.87px] mt-[3.48px] relative row-1 w-[9.153px]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45.7644 43.7948">
              <g id="Group 21">
                <g id="Group 18">
                  <g id="Group 17">{children}</g>
                  <path d={svgPaths.p2c2e7500} fill="var(--fill-0, #6366F1)" id="Subtract" />
                </g>
                <path d={svgPaths.pcd83100} fill="var(--fill-0, #272727)" id="Ellipse 9" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Helper5() {
  return (
    <div className="absolute inset-[-0.5px_-3.57%]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 1">
        <path d="M0.5 0.5H14.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function NavPanelForCreditNoteVector() {
  return (
    <div className="absolute inset-[91.67%_20.83%_8.33%_20.83%]">
      <Helper5 />
    </div>
  );
}

function ChevronDown() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]">
      <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
        <div className="absolute inset-[-8.33%_-4.17%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
            <path d="M0.5 0.5L6.5 6.5L12.5 0.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}
type NavPanelForCreditNoteInlineTextProps = {
  text: string;
};

function NavPanelForCreditNoteInlineText({ text }: NavPanelForCreditNoteInlineTextProps) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#6b7280] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">{text}</p>
    </div>
  );
}
type ContentText1Props = {
  text: string;
};

function ContentText1({ text }: ContentText1Props) {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative">
      <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Placeholder">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[10px] items-center px-[4px] py-[10px] relative w-full">
            <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] min-h-px min-w-px not-italic relative text-[#6b7280] text-[14px] text-center tracking-[0.07px]">{text}</p>
            <HelperbuttonGripVertical />
          </div>
        </div>
      </div>
    </div>
  );
}
type HelperbuttonVector1Props = {
  additionalClassNames?: string;
};

function HelperbuttonVector1({ additionalClassNames = "" }: HelperbuttonVector1Props) {
  return (
    <div className={clsx("absolute", additionalClassNames)}>
      <div className="absolute inset-[-3.7%_-33.34%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.50009 14.5001">
          <path d={svgPaths.p2a81500} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}
type HelperbuttonVectorProps = {
  additionalClassNames?: string;
};

function HelperbuttonVector({ additionalClassNames = "" }: HelperbuttonVectorProps) {
  return (
    <div className={clsx("absolute", additionalClassNames)}>
      <div className="absolute inset-[-0.5px_-4.17%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 1">
          <path d="M0.5 0.5H12.5" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}
type Helper4Props = {
  additionalClassNames?: string;
};

function Helper4({ additionalClassNames = "" }: Helper4Props) {
  return (
    <div className={additionalClassNames}>
      <div className="absolute inset-[-42.86%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.16667 2.16667">
          <path d={svgPaths.p17b77c80} id="Vector" stroke="var(--stroke-0, #E5E7EB)" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}
type Helper3Props = {
  additionalClassNames?: string;
};

function Helper3({ additionalClassNames = "" }: Helper3Props) {
  return <Helper4 additionalClassNames={clsx("absolute bottom-3/4 top-[16.67%]", additionalClassNames)} />;
}
type Vector2Props = {
  additionalClassNames?: string;
};

function Vector2({ additionalClassNames = "" }: Vector2Props) {
  return <Helper4 additionalClassNames={clsx("absolute bottom-[16.67%] top-3/4", additionalClassNames)} />;
}

function HelperbuttonGripVertical() {
  return (
    <div className="overflow-clip relative shrink-0 size-[14px]">
      <Helper4 additionalClassNames="absolute inset-[45.83%_58.33%_45.83%_33.33%]" />
      <Helper3 additionalClassNames="left-[33.33%] right-[58.33%]" />
      <Vector2 additionalClassNames="left-[33.33%] right-[58.33%]" />
      <Helper4 additionalClassNames="absolute inset-[45.83%_33.33%_45.83%_58.33%]" />
      <Helper3 additionalClassNames="left-[58.33%] right-[33.33%]" />
      <Vector2 additionalClassNames="left-[58.33%] right-[33.33%]" />
    </div>
  );
}

function HelperbuttonHelper() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative">
      <div className="bg-[#f3f4f6] content-stretch flex items-start overflow-clip pl-[2px] pr-[4px] py-[2px] relative rounded-[999px] shrink-0" data-name="Content">
        <div className="bg-white content-stretch flex items-center justify-center mr-[-2px] relative rounded-[999px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1),0px_1px_1px_0px_rgba(0,0,0,0.06)] shrink-0 size-[20px]" data-name="Icon">
          <div className="overflow-clip relative shrink-0 size-[10px]" data-name="x">
            <div className="absolute inset-1/4" data-name="Vector">
              <div className="absolute inset-[-10%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
                  <path d="M5.5 0.5L0.5 5.5" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
            <div className="absolute inset-1/4" data-name="Vector">
              <div className="absolute inset-[-10%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
                  <path d="M0.5 0.5L5.5 5.5" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex items-center justify-center mr-[-2px] overflow-clip rounded-[999px] shrink-0 size-[20px]" data-name="Icon" />
      </div>
    </div>
  );
}

function Vector1() {
  return (
    <div className="absolute inset-[12.5%_20.83%_20.83%_12.5%]">
      <div className="absolute inset-[-5.36%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.3333 10.3333">
          <path d={svgPaths.p30939700} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

function EditPaneWysiwygToolbarButton() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]">
      <div className="relative shrink-0 size-[18px]" data-name="Receipt">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
          <g clipPath="url(#clip0_2_66028)" id="Receipt">
            <g id="Vector" />
            <path d="M5.625 7.3125H12.375" id="Vector_2" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M5.625 9.5625H12.375" id="Vector_3" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p19161e80} id="Vector_4" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <defs>
            <clipPath id="clip0_2_66028">
              <rect fill="white" height="18" width="18" />
            </clipPath>
          </defs>
        </svg>
      </div>
    </div>
  );
}
type WrapperProps = {
  additionalClassNames?: string;
};

function Wrapper({ children, additionalClassNames = "" }: React.PropsWithChildren<WrapperProps>) {
  return (
    <div className="content-stretch flex h-[48px] items-center relative shrink-0 w-full">
      <div className="bg-white flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[8px]" data-name="Input">
        <div className="content-stretch flex items-center justify-between overflow-clip relative rounded-[inherit] size-full">
          <WysiwygToolbarButton additionalClassNames="bg-white shrink-0" />
          <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Content">
            <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Placeholder">
              <div className="flex flex-row items-center size-full">
                <div className="content-stretch flex gap-[10px] items-center px-[4px] py-[10px] relative w-full">
                  <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] min-h-px min-w-px not-italic relative text-[#6b7280] text-[14px] tracking-[0.07px]">{children}</p>
                  <EditPaneGripVertical />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      </div>
    </div>
  );
}

function Bold() {
  return (
    <div className="overflow-clip relative shrink-0 size-[18px]">
      <div className="absolute bottom-1/2 left-1/4 right-1/4 top-[16.67%]" data-name="Vector">
        <div className="absolute inset-[-6.25%_-4.17%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 9">
            <path d={svgPaths.p25c11780} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[16.67%] left-1/4 right-[20.83%] top-1/2" data-name="Vector">
        <div className="absolute inset-[-6.25%_-3.85%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 9">
            <path d={svgPaths.p1548e500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}
type WysiwygToolbarButtonProps = {
  additionalClassNames?: string;
};

function WysiwygToolbarButton({ additionalClassNames = "" }: WysiwygToolbarButtonProps) {
  return (
    <div className={clsx("relative rounded-[8px] size-[32px]", additionalClassNames)}>
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center relative size-full">
          <Bold />
        </div>
      </div>
    </div>
  );
}
type Helper2Props = {
  additionalClassNames?: string;
};

function Helper2({ additionalClassNames = "" }: Helper2Props) {
  return (
    <div className={additionalClassNames}>
      <div className="absolute inset-[-25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 3">
          <path d={svgPaths.p31427a00} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}
type Helper1Props = {
  additionalClassNames?: string;
};

function Helper1({ additionalClassNames = "" }: Helper1Props) {
  return <Helper2 additionalClassNames={clsx("absolute bottom-3/4 top-[16.67%]", additionalClassNames)} />;
}
type HelperProps = {
  additionalClassNames?: string;
};

function Helper({ additionalClassNames = "" }: HelperProps) {
  return <Helper2 additionalClassNames={clsx("absolute bottom-[16.67%] top-3/4", additionalClassNames)} />;
}
type VectorProps = {
  additionalClassNames?: string;
};

function Vector({ additionalClassNames = "" }: VectorProps) {
  return <Helper2 additionalClassNames={clsx("absolute bottom-[45.83%] top-[45.83%]", additionalClassNames)} />;
}

function EditPaneGripVertical() {
  return (
    <div className="overflow-clip relative shrink-0 size-[14px]">
      <Helper2 additionalClassNames="absolute inset-[45.83%_58.33%_45.83%_33.33%]" />
      <Helper1 additionalClassNames="left-[33.33%] right-[58.33%]" />
      <Helper additionalClassNames="left-[33.33%] right-[58.33%]" />
      <Helper2 additionalClassNames="absolute inset-[45.83%_33.33%_45.83%_58.33%]" />
      <Helper1 additionalClassNames="left-[58.33%] right-[33.33%]" />
      <Helper additionalClassNames="left-[58.33%] right-[33.33%]" />
    </div>
  );
}
type TextProps = {
  text: string;
};

function Text({ text, children }: React.PropsWithChildren<TextProps>) {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#6b7280] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">{text}</p>
      <div className="content-stretch flex h-[48px] items-center relative shrink-0 w-full">
        <div className="bg-white flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[8px]" data-name="Input">
          <div className="content-stretch flex items-center justify-between overflow-clip relative rounded-[inherit] size-full">
            <div className="bg-white content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]">
              <div className="relative shrink-0 size-[18px]" data-name="MapPinSimpleArea">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                  <g clipPath="url(#clip0_2_66203)" id="MapPinSimpleArea">
                    <g id="Vector" />
                    <path d={svgPaths.p22414080} id="Vector_2" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M9 6.75V12.375" id="Vector_3" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                    <path d={svgPaths.p26e61480} id="Vector_4" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                  <defs>
                    <clipPath id="clip0_2_66203">
                      <rect fill="white" height="18" width="18" />
                    </clipPath>
                  </defs>
                </svg>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Content">
              <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Placeholder">
                <div className="flex flex-row items-center size-full">
                  <div className="content-stretch flex gap-[10px] items-center px-[4px] py-[10px] relative w-full">{children}</div>
                </div>
              </div>
            </div>
          </div>
          <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
        </div>
      </div>
    </div>
  );
}

function EditPaneSwitchGroup({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-start justify-center px-[8px] py-[12px] relative w-full">
          <div className="content-stretch flex gap-[15px] items-center relative shrink-0 w-full">
            <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Block">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#6b7280] text-[14px] text-center tracking-[0.07px] w-full">{`Enter CN No Manually `}</p>
            </div>
            <div className="relative shrink-0" data-name="Switch">
              <div className="content-stretch flex items-start relative">
                <div className="relative shrink-0" data-name="_switch-small">
                  <div className="flex flex-row items-center size-full">{children}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
type ContentTextProps = {
  text: string;
};

function ContentText({ text }: ContentTextProps) {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative">
      <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Placeholder">
        <div className="content-stretch flex items-start px-[4px] py-[10px] relative w-full">
          <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] min-h-px min-w-px not-italic relative text-[#6b7280] text-[14px] text-center tracking-[0.07px]">{text}</p>
        </div>
      </div>
    </div>
  );
}
type InputTextProps = {
  text: string;
  additionalClassNames?: string;
};

function InputText({ text, additionalClassNames = "" }: InputTextProps) {
  return (
    <div className={clsx("bg-white relative rounded-[8px] shrink-0", additionalClassNames)}>
      <div className="content-stretch flex items-center justify-between overflow-clip relative rounded-[inherit] w-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[10px] relative shrink-0" data-name="Leading">
          <div className="overflow-clip relative shrink-0 size-[14px]" data-name="search">
            <div className="absolute inset-[12.5%_20.83%_20.83%_12.5%]" data-name="Vector">
              <div className="absolute inset-[-3.13%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 17">
                  <path d={svgPaths.p178f7d00} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
            <div className="absolute inset-[69.58%_12.5%_12.5%_69.58%]" data-name="Vector">
              <div className="absolute inset-[-11.63%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.3 5.3">
                  <path d="M4.8 4.8L0.5 0.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <ContentText text={text} />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
    </div>
  );
}
type EditPaneProps = {
  className?: string;
  property1?: "Default" | "Edit panel";
};

function EditPane({ className, property1 = "Edit panel" }: EditPaneProps) {
  if (property1 === "Default") {
    return (
      <div className={className || "bg-white h-[1418px] relative w-[300px]"} data-name="Property 1=Default">
        <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
        <div className="content-stretch flex flex-col gap-[8px] isolate items-start pb-[16px] relative size-full">
          <div className="bg-white content-stretch flex flex-col gap-[8px] isolate items-start pb-[16px] relative shrink-0 w-[300px] z-[4]" data-name="Edit Pane">
            <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
            <div className="shrink-0 sticky top-0 w-full z-[4]" data-name="Navs/Tabs">
              <div className="content-stretch flex flex-col gap-[10px] items-start pb-[8px] pt-[24px] px-[16px] relative w-full">
                <InputText text="Search..." additionalClassNames="w-full" />
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[24px] items-start px-[16px] relative shrink-0 w-[300px] z-[3]">
              <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#6b7280] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">Essentials</p>
                <EditPaneSwitchGroup>
                  <div className="content-stretch flex gap-[16px] items-center relative">
                    <p className="font-['Inter:Medium',sans-serif] font-medium leading-[24px] not-italic relative shrink-0 text-[#6b7280] text-[16px] tracking-[0.08px] whitespace-nowrap">Off</p>
                    <div className="bg-[#f3f4f6] content-stretch flex items-start overflow-clip pl-[2px] pr-[4px] py-[2px] relative rounded-[999px] shrink-0" data-name="Content">
                      <div className="bg-white content-stretch flex items-center justify-center mr-[-2px] relative rounded-[999px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1),0px_1px_1px_0px_rgba(0,0,0,0.06)] shrink-0 size-[20px]" data-name="Icon">
                        <div className="overflow-clip relative shrink-0 size-[10px]" data-name="x">
                          <div className="absolute inset-1/4" data-name="Vector">
                            <div className="absolute inset-[-4.17%]">
                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
                                <path d="M12.5 0.5L0.5 12.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </div>
                          </div>
                          <div className="absolute inset-1/4" data-name="Vector">
                            <div className="absolute inset-[-4.17%]">
                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
                                <path d="M0.5 0.5L12.5 12.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex items-center justify-center mr-[-2px] overflow-clip relative rounded-[999px] shrink-0 size-[20px]" data-name="Icon">
                        <div className="overflow-clip relative shrink-0 size-[10px]" data-name="check">
                          <div className="absolute bottom-[29.17%] left-[16.67%] right-[16.67%] top-1/4" data-name="Vector">
                            <div className="absolute inset-[-4.55%_-3.13%]">
                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 12">
                                <path d="M16.5 0.5L5.5 11.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="font-['Inter:Medium',sans-serif] font-medium leading-[24px] not-italic relative shrink-0 text-[#6b7280] text-[16px] tracking-[0.08px] whitespace-nowrap">On</p>
                  </div>
                </EditPaneSwitchGroup>
              </div>
              <Text text="Delivery Address">
                <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] min-h-px min-w-px not-italic relative text-[#6b7280] text-[14px] text-center tracking-[0.07px] whitespace-pre-wrap">{`Delivery  Address`}</p>
                <EditPaneGripVertical />
              </Text>
              <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#6b7280] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">{`Compliance & Legal`}</p>
                <Wrapper>E-Invoice</Wrapper>
                <Wrapper>Credit Note</Wrapper>
                <div className="content-stretch flex h-[48px] items-center relative shrink-0 w-full">
                  <div className="bg-white flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[8px]" data-name="Input">
                    <div className="content-stretch flex items-center justify-between overflow-clip relative rounded-[inherit] size-full">
                      <EditPaneWysiwygToolbarButton />
                      <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Content">
                        <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Placeholder">
                          <div className="flex flex-row items-center size-full">
                            <div className="content-stretch flex gap-[10px] items-center px-[4px] py-[10px] relative w-full">
                              <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] min-h-px min-w-px not-italic relative text-[#6b7280] text-[14px] tracking-[0.07px]">Declaration</p>
                              <EditPaneGripVertical />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute h-[946px] left-[-28px] top-0 w-[328px] z-[1]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 328 946">
              <g id="Group 1686556045">
                <path d={svgPaths.p2746b700} fill="var(--fill-0, white)" id="Union" />
                <path d={svgPaths.p1abf6e80} fill="var(--fill-0, #6B7280)" id="Bottom Beak" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    );
  }
  return (
    <button className={className || "cursor-pointer h-[1418px] relative w-[40px]"} data-name="Property 1=Edit panel">
      <div className="content-stretch flex flex-col isolate items-start pb-[16px] relative size-full">
        <div className="absolute h-[1418px] left-0 top-0 w-[328px] z-[1]">
          <div className="absolute h-[1418px] left-0 top-0 w-[328px]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 328 1418">
              <g id="Group 1686556045">
                <path d={svgPaths.p3853eb40} fill="var(--fill-0, #F8FAFC)" id="Union" />
                <path d={svgPaths.p11be3200} fill="var(--fill-0, #6B7280)" id="Bottom Beak" />
              </g>
            </svg>
          </div>
          <div className="absolute bg-[#f8fafc] content-stretch flex flex-col gap-[8px] h-[1237px] isolate items-start left-[28px] pb-[16px] top-0 w-[300px]" data-name="Edit Pane">
            <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
            <div className="shrink-0 sticky top-0 w-full z-[4]" data-name="Navs/Tabs">
              <div className="content-stretch flex flex-col gap-[10px] items-start pb-[8px] pt-[24px] px-[16px] relative w-full">
                <div className="bg-white relative rounded-[8px] shrink-0 w-full" data-name="Input">
                  <div className="content-stretch flex items-center justify-between overflow-clip relative rounded-[inherit] w-full">
                    <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[10px] relative shrink-0" data-name="Leading">
                      <div className="overflow-clip relative shrink-0 size-[14px]" data-name="search">
                        <Vector1 />
                        <div className="absolute inset-[69.58%_12.5%_12.5%_69.58%]" data-name="Vector">
                          <div className="absolute inset-[-19.93%]">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.50833 3.50833">
                              <path d="M3.00833 3.00833L0.5 0.5" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                    <ContentText text="Search..." />
                  </div>
                  <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[24px] items-start px-[16px] relative shrink-0 w-[300px] z-[3]">
              <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#6b7280] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">Essentials</p>
                <EditPaneSwitchGroup>
                  <HelperbuttonHelper />
                </EditPaneSwitchGroup>
                <div className="bg-white relative rounded-[8px] shrink-0 w-full" data-name="Switch Group">
                  <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
                  <div className="flex flex-col justify-center size-full">
                    <div className="content-stretch flex flex-col gap-[12px] items-start justify-center px-[8px] py-[12px] relative w-full">
                      <div className="content-stretch flex gap-[15px] items-center relative shrink-0 w-full">
                        <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Block">
                          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#6b7280] text-[14px] text-center tracking-[0.07px] w-full">{`Enter PO No Manually `}</p>
                        </div>
                        <div className="relative shrink-0" data-name="Switch">
                          <div className="content-stretch flex items-start relative">
                            <div className="relative shrink-0" data-name="_switch-small">
                              <div className="flex flex-row items-center size-full">
                                <HelperbuttonHelper />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <Text text="Delivery Address">
                <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] min-h-px min-w-px not-italic relative text-[#6b7280] text-[14px] text-center tracking-[0.07px] whitespace-pre-wrap">{`Delivery  Address`}</p>
                <HelperbuttonGripVertical />
              </Text>
              <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#6b7280] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">Pricing Adjustments</p>
                <div className="content-stretch flex h-[48px] items-center relative shrink-0 w-full">
                  <div className="bg-white flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[8px]" data-name="Input">
                    <div className="content-stretch flex items-center justify-between overflow-clip relative rounded-[inherit] size-full">
                      <div className="bg-white relative rounded-[8px] shrink-0 size-[32px]" data-name="_WYSIWYG-toolbar-button">
                        <div className="flex flex-row items-center justify-center size-full">
                          <div className="content-stretch flex items-center justify-center relative size-full">
                            <div className="overflow-clip relative shrink-0 size-[18px]" data-name="hash">
                              <HelperbuttonVector additionalClassNames="inset-[37.5%_16.67%_62.5%_16.67%]" />
                              <HelperbuttonVector additionalClassNames="inset-[62.5%_16.67%_37.5%_16.67%]" />
                              <HelperbuttonVector1 additionalClassNames="inset-[12.5%_58.33%_12.5%_33.33%]" />
                              <HelperbuttonVector1 additionalClassNames="inset-[12.5%_33.33%_12.5%_58.33%]" />
                            </div>
                          </div>
                        </div>
                      </div>
                      <ContentText1 text="Discount" />
                    </div>
                    <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
                  </div>
                </div>
                <div className="content-stretch flex h-[48px] items-center relative shrink-0 w-full">
                  <div className="bg-white flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[8px]" data-name="Input">
                    <div className="content-stretch flex items-center justify-between overflow-clip relative rounded-[inherit] size-full">
                      <div className="bg-white content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="_WYSIWYG-toolbar-button">
                        <div className="relative shrink-0 size-[18px]" data-name="Cardholder">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                            <g clipPath="url(#clip0_2_66446)" id="Cardholder">
                              <g id="Vector" />
                              <path d={svgPaths.p1eff1200} id="Vector_2" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                              <path d={svgPaths.p1b3a3180} id="Vector_3" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                              <path d="M2.25 6.1875H15.75" id="Vector_4" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                            </g>
                            <defs>
                              <clipPath id="clip0_2_66446">
                                <rect fill="white" height="18" width="18" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                      </div>
                      <ContentText1 text="External Expenses" />
                    </div>
                    <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#6b7280] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">{`Compliance & Legal`}</p>
                <div className="content-stretch flex h-[48px] items-center relative shrink-0 w-full">
                  <div className="bg-white flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[8px]" data-name="Input">
                    <div className="content-stretch flex items-center justify-between overflow-clip relative rounded-[inherit] size-full">
                      <EditPaneWysiwygToolbarButton />
                      <ContentText1 text="Declaration" />
                    </div>
                    <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
    </button>
  );
}
type CheckIconProps = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function CheckIcon({ className, property1 = "Default" }: CheckIconProps) {
  const isVariant2 = property1 === "Variant2";
  return (
    <div className={className || `relative rounded-[4px] size-[14px] ${isVariant2 ? "bg-[#6366f1]" : ""}`}>
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center overflow-clip relative size-full">
          <div className={`overflow-clip shrink-0 size-[14px] ${isVariant2 ? "relative" : ""}`} data-name="check">
            {isVariant2 && (
              <div className="absolute bottom-[29.17%] left-[16.67%] right-[16.67%] top-1/4" data-name="Vector">
                <div className="absolute inset-[-7.79%_-5.36%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.3333 7.41667">
                    <path d={svgPaths.p18c8c900} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#6366f1] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ChevronsUpDown({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-name="chevrons-up-down">
      <div className="absolute inset-[62.5%_29.17%_16.67%_29.17%]" data-name="Vector">
        <div className="absolute inset-[-10%_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 6">
            <path d="M0.5 0.5L5.5 5.5L10.5 0.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[16.67%_29.17%_62.5%_29.17%]" data-name="Vector">
        <div className="absolute inset-[-10%_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 6">
            <path d="M0.5 5.5L5.5 0.5L10.5 5.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}
type NavPanelForCreditNoteProps = {
  className?: string;
  property1?: "Default" | "Recipient Details" | "CN Details" | "Closed" | "Items" | "Collapase";
};

function NavPanelForCreditNote({ className, property1 = "Default" }: NavPanelForCreditNoteProps) {
  const isClosed = property1 === "Closed";
  const isCnDetails = property1 === "CN Details";
  const isCollapaseOrCnDetailsOrRecipientDetails = ["Collapase", "CN Details", "Recipient Details"].includes(property1);
  const isCollapaseOrCnDetailsOrRecipientDetailsOrItems = ["Collapase", "CN Details", "Recipient Details", "Items"].includes(property1);
  const isCollapaseOrRecipientDetailsOrItems = ["Collapase", "Recipient Details", "Items"].includes(property1);
  const isDefault = property1 === "Default";
  const isDefaultOrCollapaseOrCnDetailsOrRecipientDetailsOrItems = ["Default", "Collapase", "CN Details", "Recipient Details", "Items"].includes(property1);
  const isItems = property1 === "Items";
  const isRecipientDetails = property1 === "Recipient Details";
  return (
    <div className={className || `relative w-[273px] ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "h-[1257px]" : isClosed ? "h-[1256px]" : "h-[1248px]"}`}>
      <div className={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "absolute flex h-[1257px] items-center justify-center left-0 top-0 w-[273px]" : isClosed ? "relative size-full" : "absolute h-[1257px] left-[4px] top-[-1px] w-[273px]"}>
        <div className={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "-scale-y-100 flex-none rotate-180" : isClosed ? "absolute flex h-[1257px] items-center justify-center left-[-235px] top-0 w-[273px]" : "absolute flex h-[1766px] items-center justify-center left-0 top-0 w-[273px]"}>
          <div className={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "h-[1257px] relative w-[273px]" : "-scale-y-100 flex-none rotate-180"}>
            {isCollapaseOrCnDetailsOrRecipientDetailsOrItems && (
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 273 1257">
                <g id="Group 1686556045">
                  <path d={svgPaths.p2c093300} fill={["Recipient Details", "Items"].includes(property1) ? "var(--fill-0, white)" : "var(--fill-0, #F8FAFC)"} id="Union" />
                  <g id="Frame 2147224382">
                    <path d={svgPaths.p2f61fb80} fill="var(--fill-0, #6B7280)" id="Bottom Beak" />
                  </g>
                </g>
              </svg>
            )}
            {["Default", "Closed"].includes(property1) && (
              <div className={`relative w-[273px] ${isClosed ? "h-[1257px]" : "h-[1766px]"}`}>
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox={isClosed ? "0 0 273 1257" : "0 0 273 1766"}>
                  <g id={isClosed ? "Group 1686556046" : "Group 1686556045"}>
                    <path d={isClosed ? svgPaths.p2c093300 : svgPaths.p2b58eb00} fill="var(--fill-0, #F8FAFC)" id="Union" />
                    <g id="Frame 2147224382">
                      <path d={isClosed ? svgPaths.p11be3200 : svgPaths.pddd00c0} fill="var(--fill-0, #6B7280)" id="Bottom Beak" />
                    </g>
                  </g>
                </svg>
              </div>
            )}
          </div>
        </div>
        {isClosed && (
          <div className="absolute content-stretch flex flex-col h-[1257px] items-start left-[-235px] top-0 w-[245px]">
            <div className="h-[345px] relative shrink-0 w-full">
              <div className="content-stretch flex flex-col items-center overflow-clip relative rounded-[inherit] size-full">
                <div className="relative shrink-0 w-full" data-name="Content">
                  <div className="flex flex-row items-center size-full">
                    <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                      <NavPanelForCreditNoteInlineText text="Pages overview" />
                      <div className="flex items-center justify-center relative shrink-0">
                        <div className="flex-none rotate-180">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative size-[20px]" data-name="Icon">
                            <ChevronDown />
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-center relative shrink-0">
                        <div className="flex-none rotate-180">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative size-[20px]" data-name="Icon">
                            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="plus">
                              <div className="absolute bottom-1/2 left-[20.83%] right-[20.83%] top-1/2" data-name="Vector">
                                <Helper5 />
                              </div>
                              <div className="absolute bottom-[20.83%] left-1/2 right-1/2 top-[20.83%]" data-name="Vector">
                                <div className="absolute inset-[-3.57%_-0.5px]">
                                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 15">
                                    <path d="M0.5 0.5V14.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col isolate items-start p-[20px] relative shrink-0 w-[159.2px]" data-name="Body">
                  <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0 w-[119.2px] z-[1]">
                    <div className="bg-white h-[168.4px] relative rounded-[1.2px] shrink-0 w-[120px]" data-name="Letter to bank - 1ST Draft">
                      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
                        <div className="content-stretch flex flex-col gap-[1.937px] items-center p-[4.8px] relative size-full">
                          <div className="content-stretch flex flex-col gap-[3.2px] items-center relative rounded-[2.542px] shrink-0 w-[92.2px]">
                            <div className="content-stretch flex flex-col gap-[1.6px] items-start relative shrink-0 w-full">
                              <Component />
                              <Text1 text="Reference No:" />
                              <Component1 />
                              <NavPanelForCreditNoteText1 text="Subject:" />
                              <NavPanelForCreditNoteText2 text="Dear Sir/Madam," />
                              <Wrapper1 text="We are a registered business entity under GSTIN," text1="," text2="This declaration is made voluntarily and truthfully to support the license application." text3="36AAECA1234F1Z2" additionalClassNames="px-[0.8px] py-[0.4px]" />
                              <div className="content-stretch flex flex-col items-start p-[1.2px] relative rounded-[4px] shrink-0 w-[92.2px]">
                                <div className="content-stretch flex items-center relative shrink-0 w-full">
                                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-[3.2px] not-italic relative shrink-0 text-[2.4px] text-black tracking-[0.012px] whitespace-nowrap">{`Thanking You , `}</p>
                                </div>
                                <div className="content-stretch flex gap-[0.8px] items-center relative shrink-0 w-full">
                                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-[3.2px] not-italic relative shrink-0 text-[2.4px] text-black tracking-[0.012px] whitespace-nowrap">Yours Faithfully ,</p>
                                  <div className="h-[4.4px] shrink-0 w-[20.8px]" data-name="Input" />
                                </div>
                              </div>
                              <div className="bg-white relative rounded-[4px] shrink-0 w-[92.2px]">
                                <div className="content-stretch flex flex-col items-start p-[1.2px] relative w-full">
                                  <div className="content-stretch flex items-center relative shrink-0 w-full">
                                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Input">
                                      <div className="content-stretch flex flex-col gap-[1.6px] items-start relative shrink-0" data-name="_input-small">
                                        <Input1>
                                          <div className="content-stretch flex items-start px-[0.8px] py-px relative shrink-0" data-name="Placeholder">
                                            <p className="font-['Italianno:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#6366f1] text-[3.2px] tracking-[0.016px] whitespace-nowrap">Bhasker Rao</p>
                                          </div>
                                        </Input1>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="content-stretch flex items-center relative shrink-0 w-full">
                                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Input">
                                      <div className="content-stretch flex flex-col gap-[1.6px] items-start relative shrink-0" data-name="_input-small">
                                        <Input1>
                                          <PlaceholderText text="Bhasker Rao" additionalClassNames="px-[0.8px] py-px" />
                                        </Input1>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="content-stretch flex items-center relative shrink-0 w-full">
                                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Input">
                                      <div className="content-stretch flex flex-col gap-[1.6px] items-start relative shrink-0" data-name="_input-small">
                                        <Input1>
                                          <PlaceholderText text="Proprietor" additionalClassNames="px-[0.8px] py-px" />
                                        </Input1>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="content-stretch flex items-center relative shrink-0 w-full">
                                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Input">
                                      <div className="content-stretch flex flex-col gap-[1.6px] items-start relative shrink-0" data-name="_input-small">
                                        <Input1>
                                          <PlaceholderText text="+91-836903270" additionalClassNames="px-[0.8px] py-px" />
                                        </Input1>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="content-stretch flex items-center relative shrink-0 w-full">
                                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Input">
                                      <div className="content-stretch flex flex-col gap-[1.6px] items-start relative shrink-0" data-name="_input-small">
                                        <Input1>
                                          <PlaceholderText text="bhasker.rao@gmail.com" additionalClassNames="px-[0.8px] py-px" />
                                        </Input1>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <p className="font-['Inter:Medium',sans-serif] font-medium leading-[2.56px] not-italic relative shrink-0 text-[#363637] text-[1.6px] tracking-[0.008px] whitespace-nowrap">Page 1/1 This is a digitally signed document.</p>
                          </div>
                        </div>
                      </div>
                      <div aria-hidden="true" className="absolute border-4 border-[#dbeafe] border-solid inset-[-4px] pointer-events-none rounded-[5.2px] shadow-[0px_0px_0px_0.8px_rgba(59,130,246,0.25)]" />
                    </div>
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
                      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.07px] whitespace-nowrap">1</p>
                      <div className="overflow-clip relative shrink-0 size-[14px]" data-name="more-horizontal">
                        <Helper2 additionalClassNames="absolute inset-[45.83%]" />
                        <Vector additionalClassNames="left-3/4 right-[16.67%]" />
                        <Vector additionalClassNames="left-[16.67%] right-3/4" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[20px] isolate items-start p-[20px] relative shrink-0 w-[159.2px]" data-name="Body">
                  <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0 w-[119.2px] z-[1]">
                    <div className="bg-white h-[168.4px] relative rounded-[1.2px] shrink-0 w-[120px]" data-name="Letter to bank - 1ST Draft">
                      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
                        <div className="content-stretch flex flex-col gap-[1.937px] items-center p-[4.8px] relative size-full">
                          <div className="content-stretch flex flex-col gap-[3.2px] items-center relative rounded-[2.542px] shrink-0 w-[92.2px]">
                            <div className="content-stretch flex flex-col gap-[1.6px] items-start relative shrink-0 w-full">
                              <Component />
                              <Text1 text="Reference No:" />
                              <Component1 />
                              <NavPanelForCreditNoteText1 text="Subject:" />
                              <NavPanelForCreditNoteText2 text="Dear Sir/Madam," />
                              <Wrapper1 text="We are a registered business entity under GSTIN," text1="," text2="This declaration is made voluntarily and truthfully to support the license application." text3="36AAECA1234F1Z2" additionalClassNames="px-[0.8px] py-[0.4px]" />
                              <div className="content-stretch flex flex-col items-start p-[1.2px] relative rounded-[4px] shrink-0 w-[92.2px]">
                                <div className="content-stretch flex items-center relative shrink-0 w-full">
                                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-[3.2px] not-italic relative shrink-0 text-[2.4px] text-black tracking-[0.012px] whitespace-nowrap">{`Thanking You , `}</p>
                                </div>
                                <div className="content-stretch flex gap-[0.8px] items-center relative shrink-0 w-full">
                                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-[3.2px] not-italic relative shrink-0 text-[2.4px] text-black tracking-[0.012px] whitespace-nowrap">Yours Faithfully ,</p>
                                  <div className="h-[4.4px] shrink-0 w-[20.8px]" data-name="Input" />
                                </div>
                              </div>
                              <div className="bg-white relative rounded-[4px] shrink-0 w-[92.2px]">
                                <div className="content-stretch flex flex-col items-start p-[1.2px] relative w-full">
                                  <div className="content-stretch flex items-center relative shrink-0 w-full">
                                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Input">
                                      <div className="content-stretch flex flex-col gap-[1.6px] items-start relative shrink-0" data-name="_input-small">
                                        <Input1>
                                          <div className="content-stretch flex items-start px-[0.8px] py-px relative shrink-0" data-name="Placeholder">
                                            <p className="font-['Italianno:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#6366f1] text-[3.2px] tracking-[0.016px] whitespace-nowrap">Bhasker Rao</p>
                                          </div>
                                        </Input1>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="content-stretch flex items-center relative shrink-0 w-full">
                                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Input">
                                      <div className="content-stretch flex flex-col gap-[1.6px] items-start relative shrink-0" data-name="_input-small">
                                        <Input1>
                                          <PlaceholderText text="Bhasker Rao" additionalClassNames="px-[0.8px] py-px" />
                                        </Input1>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="content-stretch flex items-center relative shrink-0 w-full">
                                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Input">
                                      <div className="content-stretch flex flex-col gap-[1.6px] items-start relative shrink-0" data-name="_input-small">
                                        <Input1>
                                          <PlaceholderText text="Proprietor" additionalClassNames="px-[0.8px] py-px" />
                                        </Input1>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="content-stretch flex items-center relative shrink-0 w-full">
                                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Input">
                                      <div className="content-stretch flex flex-col gap-[1.6px] items-start relative shrink-0" data-name="_input-small">
                                        <Input1>
                                          <PlaceholderText text="+91-836903270" additionalClassNames="px-[0.8px] py-px" />
                                        </Input1>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="content-stretch flex items-center relative shrink-0 w-full">
                                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Input">
                                      <div className="content-stretch flex flex-col gap-[1.6px] items-start relative shrink-0" data-name="_input-small">
                                        <Input1>
                                          <PlaceholderText text="bhasker.rao@gmail.com" additionalClassNames="px-[0.8px] py-px" />
                                        </Input1>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <p className="font-['Inter:Medium',sans-serif] font-medium leading-[2.56px] not-italic relative shrink-0 text-[#363637] text-[1.6px] tracking-[0.008px] whitespace-nowrap">Page 1/1 This is a digitally signed document.</p>
                          </div>
                        </div>
                      </div>
                      <div aria-hidden="true" className="absolute border-4 border-[#dbeafe] border-solid inset-[-4px] pointer-events-none rounded-[5.2px] shadow-[0px_0px_0px_0.8px_rgba(59,130,246,0.25)]" />
                    </div>
                    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
                      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.07px] whitespace-nowrap">2</p>
                      <div className="absolute left-[16px] overflow-clip size-[14px] top-[7.5px]" data-name="more-horizontal">
                        <Helper2 additionalClassNames="absolute inset-[45.83%]" />
                        <Vector additionalClassNames="left-3/4 right-[16.67%]" />
                        <Vector additionalClassNames="left-[16.67%] right-3/4" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
            </div>
            <div className="content-stretch flex flex-col gap-[6px] h-[524px] items-start relative shrink-0 w-full" data-name="Dropdown">
              <div className="relative shrink-0 w-full" data-name="Content">
                <div className="flex flex-row items-center size-full">
                  <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                    <NavPanelForCreditNoteInlineText text="Structure" />
                    <div className="flex items-center justify-center relative shrink-0">
                      <div className="-scale-y-100 flex-none rotate-180">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                            <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                              <div className="absolute inset-[-8.33%_-4.17%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
                                  <path d="M12.5 6.5L6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="_nav-active-link">
                <div className="relative shrink-0 w-full" data-name="Content">
                  <div className="flex flex-row items-center size-full">
                    <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                      <div className="flex items-center justify-center relative shrink-0">
                        <div className="flex-none rotate-180">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative size-[20px]" data-name="Icon">
                            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                              <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                                <div className="absolute inset-[-8.33%_-4.17%]">
                                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
                                    <path d="M12.5 6.5L6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                        <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="building-2">
                            <div className="absolute bottom-[8.33%] left-1/4 right-1/4 top-[8.33%]" data-name="Vector">
                              <div className="absolute inset-[-2.5%_-4.17%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 21">
                                  <path d={svgPaths.p18c7d980} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute bottom-[8.33%] left-[8.33%] right-3/4 top-1/2" data-name="Vector">
                              <div className="absolute inset-[-5%_-12.5%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 11">
                                  <path d={svgPaths.p35cd2280} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute bottom-[8.33%] left-3/4 right-[8.33%] top-[37.5%]" data-name="Vector">
                              <div className="absolute inset-[-3.85%_-12.5%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 14">
                                  <path d={svgPaths.p3e980700} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute bottom-3/4 left-[41.67%] right-[41.67%] top-1/4" data-name="Vector">
                              <div className="absolute inset-[-0.5px_-12.5%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 1">
                                  <path d="M0.5 0.5H4.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute inset-[41.67%_41.67%_58.33%_41.67%]" data-name="Vector">
                              <div className="absolute inset-[-0.5px_-12.5%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 1">
                                  <path d="M0.5 0.5H4.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute inset-[58.33%_41.67%_41.67%_41.67%]" data-name="Vector">
                              <div className="absolute inset-[-0.5px_-12.5%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 1">
                                  <path d="M0.5 0.5H4.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute bottom-1/4 left-[41.67%] right-[41.67%] top-3/4" data-name="Vector">
                              <div className="absolute inset-[-0.5px_-12.5%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 1">
                                  <path d="M0.5 0.5H4.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#1f2937] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">Billing Details</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full">
                <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="_nav-active-link">
                  <div className="relative shrink-0 w-full" data-name="Content">
                    <div className="flex flex-row items-center size-full">
                      <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                        <div className="content-stretch flex items-center justify-center opacity-0 overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                            <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                              <div className="absolute inset-[-8.33%_-4.17%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
                                  <path d="M12.5 6.5L6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                        <NavPanelForCreditNoteInlineText text="Customer Type" />
                        <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                            <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                              <div className="absolute inset-[-4.55%_-2.78%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                  <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                              <div className="absolute inset-[-5.56%_-5%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                  <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="_nav-active-link">
                  <div className="relative shrink-0 w-full" data-name="Content">
                    <div className="flex flex-row items-center size-full">
                      <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                        <div className="content-stretch flex items-center justify-center opacity-0 overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                            <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                              <div className="absolute inset-[-8.33%_-4.17%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
                                  <path d="M12.5 6.5L6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                        <NavPanelForCreditNoteInlineText text="Invoice No" />
                        <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                            <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                              <div className="absolute inset-[-4.55%_-2.78%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                  <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                              <div className="absolute inset-[-5.56%_-5%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                  <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="_nav-active-link">
                  <div className="relative shrink-0 w-full" data-name="Content">
                    <div className="flex flex-row items-center size-full">
                      <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                        <div className="content-stretch flex items-center justify-center opacity-0 overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                            <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                              <div className="absolute inset-[-8.33%_-4.17%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
                                  <path d="M12.5 6.5L6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                        <NavPanelForCreditNoteInlineText text="Invoice Date" />
                        <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                            <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                              <div className="absolute inset-[-4.55%_-2.78%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                  <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                              <div className="absolute inset-[-5.56%_-5%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                  <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 w-full" data-name="Content">
                  <div className="flex flex-row items-center size-full">
                    <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                      <div className="content-stretch flex items-center justify-center opacity-0 overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
                        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                          <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                            <div className="absolute inset-[-8.33%_-4.17%]">
                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
                                <path d="M12.5 6.5L6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                      <NavPanelForCreditNoteInlineText text="Terms" />
                      <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                        <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                          <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                            <div className="absolute inset-[-4.55%_-2.78%]">
                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </div>
                          </div>
                          <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                            <div className="absolute inset-[-5.56%_-5%]">
                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="_nav-active-link">
                  <div className="relative shrink-0 w-full" data-name="Content">
                    <div className="flex flex-row items-center size-full">
                      <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                        <div className="content-stretch flex items-center justify-center opacity-0 overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                            <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                              <div className="absolute inset-[-8.33%_-4.17%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
                                  <path d="M12.5 6.5L6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                        <NavPanelForCreditNoteInlineText text="Due Date" />
                        <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                            <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                              <div className="absolute inset-[-4.55%_-2.78%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                  <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                              <div className="absolute inset-[-5.56%_-5%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                  <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="_nav-active-link">
                  <div className="relative shrink-0 w-full" data-name="Content">
                    <div className="flex flex-row items-center size-full">
                      <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                        <div className="content-stretch flex items-center justify-center opacity-0 overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                            <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                              <div className="absolute inset-[-8.33%_-4.17%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
                                  <path d="M12.5 6.5L6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                        <NavPanelForCreditNoteInlineText text="Place of Supply" />
                        <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                            <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                              <div className="absolute inset-[-4.55%_-2.78%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                  <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                              <div className="absolute inset-[-5.56%_-5%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                  <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="_nav-active-link">
                  <div className="relative shrink-0 w-full" data-name="Content">
                    <div className="flex flex-row items-center size-full">
                      <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                        <div className="content-stretch flex items-center justify-center opacity-0 overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                            <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                              <div className="absolute inset-[-8.33%_-4.17%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
                                  <path d="M12.5 6.5L6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                        <NavPanelForCreditNoteInlineText text="Customer Name" />
                        <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                            <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                              <div className="absolute inset-[-4.55%_-2.78%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                  <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                              <div className="absolute inset-[-5.56%_-5%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                  <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="_nav-active-link">
                  <div className="relative shrink-0 w-full" data-name="Content">
                    <div className="flex flex-row items-center size-full">
                      <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                        <div className="content-stretch flex items-center justify-center opacity-0 overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                            <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                              <div className="absolute inset-[-8.33%_-4.17%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
                                  <path d="M12.5 6.5L6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                        <NavPanelForCreditNoteInlineText text="Billing Address" />
                        <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                            <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                              <div className="absolute inset-[-4.55%_-2.78%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                  <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                              <div className="absolute inset-[-5.56%_-5%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                  <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="_nav-active-link">
                  <div className="relative shrink-0 w-full" data-name="Content">
                    <div className="flex flex-row items-center size-full">
                      <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                        <div className="content-stretch flex items-center justify-center opacity-0 overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                            <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                              <div className="absolute inset-[-8.33%_-4.17%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
                                  <path d="M12.5 6.5L6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                        <NavPanelForCreditNoteInlineText text="Shipping Address" />
                        <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                            <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                              <div className="absolute inset-[-4.55%_-2.78%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                  <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                              <div className="absolute inset-[-5.56%_-5%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                  <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="_nav-active-link">
                <div className="relative shrink-0 w-full" data-name="Content">
                  <div className="flex flex-row items-center size-full">
                    <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                      <div className="flex items-center justify-center relative shrink-0">
                        <div className="flex-none rotate-180">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative size-[20px]" data-name="Icon">
                            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                              <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                                <div className="absolute inset-[-8.33%_-4.17%]">
                                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
                                    <path d="M12.5 6.5L6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                        <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="file-text">
                            <div className="absolute inset-[8.33%_16.67%]" data-name="Vector">
                              <div className="absolute inset-[-2.5%_-3.13%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 21">
                                  <path d={svgPaths.pe0f4d80} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute inset-[8.33%_16.67%_66.67%_58.33%]" data-name="Vector">
                              <div className="absolute inset-[-8.33%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 7">
                                  <path d="M0.5 0.5V6.5H6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute inset-[54.17%_33.33%_45.83%_33.33%]" data-name="Vector">
                              <div className="absolute inset-[-0.5px_-6.25%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 1">
                                  <path d="M8.5 0.5H0.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute inset-[70.83%_33.33%_29.17%_33.33%]" data-name="Vector">
                              <div className="absolute inset-[-0.5px_-6.25%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 1">
                                  <path d="M8.5 0.5H0.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute inset-[37.5%_58.33%_62.5%_33.33%]" data-name="Vector">
                              <div className="absolute inset-[-0.5px_-25%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 1">
                                  <path d="M2.5 0.5H0.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#1f2937] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">Items Table</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full">
                <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="_nav-active-link">
                  <div className="relative shrink-0 w-full" data-name="Content">
                    <div className="flex flex-row items-center size-full">
                      <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                        <div className="content-stretch flex items-center justify-center opacity-0 overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                            <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                              <div className="absolute inset-[-8.33%_-4.17%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
                                  <path d="M12.5 6.5L6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                        <NavPanelForCreditNoteInlineText text="Item 1" />
                        <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                            <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                              <div className="absolute inset-[-4.55%_-2.78%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                  <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                              <div className="absolute inset-[-5.56%_-5%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                  <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="_nav-active-link">
                  <div className="relative shrink-0 w-full" data-name="Content">
                    <div className="flex flex-row items-center size-full">
                      <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                        <div className="content-stretch flex items-center justify-center opacity-0 overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                            <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                              <div className="absolute inset-[-8.33%_-4.17%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
                                  <path d="M12.5 6.5L6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                        <NavPanelForCreditNoteInlineText text="Item 2" />
                        <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                            <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                              <div className="absolute inset-[-4.55%_-2.78%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                  <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                              <div className="absolute inset-[-5.56%_-5%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                  <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="_nav-active-link">
                <div className="relative shrink-0 w-full" data-name="Content">
                  <div className="flex flex-row items-center size-full">
                    <div className="content-stretch flex items-center justify-between px-[16px] py-[8px] relative w-full">
                      <div className="flex items-center justify-center relative shrink-0">
                        <div className="flex-none rotate-180">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative size-[20px]" data-name="Icon">
                            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                              <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                                <div className="absolute inset-[-8.33%_-4.17%]">
                                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
                                    <path d="M12.5 6.5L6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                        <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="stamp">
                            <NavPanelForCreditNoteVector />
                            <div className="absolute bottom-1/4 left-[16.67%] right-[16.67%] top-[54.17%]" data-name="Vector">
                              <div className="absolute inset-[-10%_-3.13%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 6">
                                  <path d={svgPaths.p32110000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute inset-[8.33%_37.5%_45.83%_37.5%]" data-name="Vector">
                              <div className="absolute inset-[-4.55%_-8.33%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 12">
                                  <path d={svgPaths.p1c686d80} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#1f2937] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">{`Closing & Signature`}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full">
                <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="_nav-active-link">
                  <div className="relative shrink-0 w-full" data-name="Content">
                    <div className="flex flex-row items-center size-full">
                      <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                        <div className="content-stretch flex items-center justify-center opacity-0 overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                            <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                              <div className="absolute inset-[-8.33%_-4.17%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
                                  <path d="M12.5 6.5L6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                        <NavPanelForCreditNoteInlineText text="Payment Details" />
                        <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                            <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                              <div className="absolute inset-[-4.55%_-2.78%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                  <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                              <div className="absolute inset-[-5.56%_-5%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                  <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="_nav-active-link">
                  <div className="relative shrink-0 w-full" data-name="Content">
                    <div className="flex flex-row items-center size-full">
                      <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                        <div className="content-stretch flex items-center justify-center opacity-0 overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                            <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                              <div className="absolute inset-[-8.33%_-4.17%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
                                  <path d="M12.5 6.5L6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                        <NavPanelForCreditNoteInlineText text="Signature" />
                        <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                            <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                              <div className="absolute inset-[-4.55%_-2.78%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                  <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                              <div className="absolute inset-[-5.56%_-5%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                  <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="_nav-active-link">
                  <div className="relative shrink-0 w-full" data-name="Content">
                    <div className="flex flex-row items-center size-full">
                      <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                        <div className="content-stretch flex items-center justify-center opacity-0 overflow-clip relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                            <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                              <div className="absolute inset-[-8.33%_-4.17%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
                                  <path d="M12.5 6.5L6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#6b7280] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">{`Terms & Conditions`}</p>
                        </div>
                        <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                            <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                              <div className="absolute inset-[-4.55%_-2.78%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                  <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                              <div className="absolute inset-[-5.56%_-5%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                  <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <div aria-hidden={isClosed ? "true" : undefined} className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "content-stretch flex flex-col h-[1257px] items-start left-0 top-0 w-[245px]" : isClosed ? "border border-[#e5e7eb] border-solid inset-0 pointer-events-none" : "content-stretch flex flex-col items-start left-0 top-[8px] w-[245px]"}`}>
        {isDefaultOrCollapaseOrCnDetailsOrRecipientDetailsOrItems && (
          <>
            <div className="h-[345px] relative shrink-0 w-full">
              <div className="content-stretch flex flex-col items-center overflow-clip relative rounded-[inherit] size-full">
                <div className="relative shrink-0 w-full" data-name="Content">
                  <div className="flex flex-row items-center size-full">
                    <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                      <NavPanelForCreditNoteInlineText text="Pages overview" />
                      <div className="flex items-center justify-center relative shrink-0">
                        <div className="flex-none rotate-180">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative size-[20px]" data-name="Icon">
                            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-down">
                              <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                                <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-8.33%_-4.17%]" : "inset-[-12.5%_-6.25%]"}`}>
                                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 13 7" : "0 0 9 5"}>
                                    <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "M0.5 0.5L6.5 6.5L12.5 0.5" : "M0.5 0.5L4.5 4.5L8.5 0.5"} id="Vector" stroke={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "var(--stroke-0, black)" : "var(--stroke-0, #1F2937)"} strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-center relative shrink-0">
                        <div className="flex-none rotate-180">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative size-[20px]" data-name="Icon">
                            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="plus">
                              <div className="absolute bottom-1/2 left-[20.83%] right-[20.83%] top-1/2" data-name="Vector">
                                <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-0.5px_-3.57%]" : "inset-[-0.5px_-5.36%]"}`}>
                                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 15 1" : "0 0 10.3333 1"}>
                                    <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "M0.5 0.5H14.5" : "M0.5 0.5H9.83333"} id="Vector" stroke={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "var(--stroke-0, black)" : "var(--stroke-0, #1F2937)"} strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                </div>
                              </div>
                              <div className="absolute bottom-[20.83%] left-1/2 right-1/2 top-[20.83%]" data-name="Vector">
                                <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-3.57%_-0.5px]" : "inset-[-5.36%_-0.5px]"}`}>
                                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 1 15" : "0 0 1 10.3333"}>
                                    <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "M0.5 0.5V14.5" : "M0.5 0.5V9.83333"} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col isolate items-start p-[20px] relative shrink-0 w-[159.2px]" data-name="Body">
                  <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0 w-[119.2px] z-[1]">
                    <div className="bg-white h-[168.4px] relative rounded-[1.2px] shrink-0 w-[120px]" data-name="Letter to bank - 1ST Draft">
                      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
                        <div className="content-stretch flex flex-col gap-[1.937px] items-center p-[4.8px] relative size-full">
                          <div className="content-stretch flex flex-col gap-[3.2px] items-center relative rounded-[2.542px] shrink-0 w-[92.2px]">
                            <div className="content-stretch flex flex-col gap-[1.6px] items-start relative shrink-0 w-full">
                              <div className="relative shrink-0 w-[92.2px]" data-name="Component 41">
                                <div aria-hidden="true" className="absolute border-[#6366f1] border-b-[0.3px] border-solid inset-0 pointer-events-none" />
                                <div className="flex flex-row items-center size-full">
                                  <div className="content-stretch flex gap-[1.6px] items-center relative w-full">
                                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[1.04px] items-start min-h-px min-w-px relative">
                                      <p className={`font-["Inter:Semi_Bold",sans-serif] font-semibold not-italic relative shrink-0 text-black whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "leading-[3.2px] text-[2.4px] tracking-[0.012px]" : "leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]"}`}>Aiyug Beyondtax Pvt Ltd</p>
                                      <div className="content-stretch flex gap-[0.441px] items-start relative shrink-0">
                                        <p className={`not-italic relative shrink-0 text-[#6b7280] whitespace-pre ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Regular",sans-serif] font-normal leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>
                                          {`Floor 8 Hi-Tech City, `}
                                          <br aria-hidden="true" />
                                          {`Hyderabad,  Telangana-India, 500036`}
                                        </p>
                                      </div>
                                      <div className="content-stretch flex gap-[1.2px] items-start relative shrink-0">
                                        <div className="content-stretch flex items-center justify-center pr-[0.8px] relative shrink-0">
                                          <div aria-hidden="true" className="absolute border-[#6b7280] border-r-[0.1px] border-solid inset-0 pointer-events-none" />
                                          <p className={`not-italic relative shrink-0 text-black whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>GSTIN 12ABCDE345E</p>
                                        </div>
                                        <div className="content-stretch flex items-center justify-center px-[0.8px] relative shrink-0">
                                          <div aria-hidden="true" className="absolute border-[#6b7280] border-r-[0.1px] border-solid inset-0 pointer-events-none" />
                                          <p className={`leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[0px] whitespace-pre ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium text-[12px] tracking-[0.012px] tracking-[0.06px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold text-[2.8px] text-center tracking-[0.0028px] tracking-[0.014px]'}`}>
                                            <span className={`text-black ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "leading-[16px]" : "leading-[4px]"}`}>Mobile</span>
                                            <span className={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "leading-[16px]" : "leading-[4px]"}>{`  +91 9876543210`}</span>
                                          </p>
                                        </div>
                                        <p className={`leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[0px] whitespace-pre ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium text-[12px] tracking-[0.012px] tracking-[0.06px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold text-[2.8px] text-center tracking-[0.0028px] tracking-[0.014px]'}`}>
                                          <span className={`text-black ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "leading-[16px]" : "leading-[4px]"}`}>Email</span>
                                          <span className={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "leading-[16px]" : "leading-[4px]"}>{`  info@aiyug.com`}</span>
                                        </p>
                                      </div>
                                    </div>
                                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
                                      <div className="col-1 h-[15.8px] ml-0 mt-0 rounded-[50px] row-1 w-[14.871px]" />
                                      <div className="col-1 h-[8.759px] ml-[2.87px] mt-[3.48px] relative row-1 w-[9.153px]">
                                        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 45.7644 43.7948" : "0 0 9.15308 8.75896"}>
                                          <g id="Group 21">
                                            <g id="Group 18">
                                              <g id="Group 17">
                                                <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? svgPaths.pe1b61b0 : svgPaths.p16e0aa00} fill="var(--fill-0, #6366F1)" id="Union" />
                                              </g>
                                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? svgPaths.p2c2e7500 : svgPaths.p19e39300} fill="var(--fill-0, #6366F1)" id="Subtract" />
                                            </g>
                                            <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? svgPaths.pcd83100 : svgPaths.p10a9f00} fill="var(--fill-0, #272727)" id="Ellipse 9" />
                                          </g>
                                        </svg>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="content-stretch flex flex-col gap-[1.6px] items-start px-[1.2px] relative rounded-[4px] shrink-0 w-[92.2px]">
                                <div className="content-stretch flex gap-[0.8px] items-center relative shrink-0 w-full">
                                  <p className={`not-italic relative shrink-0 text-black whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>Date:</p>
                                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-[22.4px]" data-name="Input">
                                    <div className="relative shrink-0" data-name="Input">
                                      <div className="content-stretch flex flex-col items-start relative">
                                        <div className="relative shrink-0" data-name="Input">
                                          <div className="content-stretch flex flex-col items-start relative">
                                            <div className="relative shrink-0" data-name="_input-small">
                                              <div className="content-stretch flex flex-col gap-[1.6px] items-start relative">
                                                <div className="bg-white relative shrink-0" data-name="Input">
                                                  <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit]">
                                                    <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                                      <div className="content-stretch flex items-start p-[1.6px] relative shrink-0" data-name="Placeholder">
                                                        <p className={`not-italic relative shrink-0 text-[#6366f1] whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>01-12-2025</p>
                                                      </div>
                                                    </div>
                                                    <div className="content-stretch flex gap-[1.6px] items-center p-[1.6px] relative shrink-0" data-name="Trailing">
                                                      <div className="overflow-clip relative shrink-0 size-[2.8px]" data-name="calendar-days">
                                                        <div className="absolute inset-[16.67%_12.5%_8.33%_12.5%]" data-name="Vector">
                                                          <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-2.78%]" : "inset-[-4.76%]"}`}>
                                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 19 19" : "0 0 2.3 2.3"}>
                                                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? svgPaths.p5055500 : svgPaths.p234bdf30} id="Vector" stroke={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "var(--stroke-0, black)" : "var(--stroke-0, #6B7280)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth={isDefault ? "0.2" : undefined} />
                                                            </svg>
                                                          </div>
                                                        </div>
                                                        <div className="absolute bottom-3/4 left-[66.67%] right-[33.33%] top-[8.33%]" data-name="Vector">
                                                          <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-12.5%_-0.5px]" : "inset-[-21.43%_-0.1px]"}`}>
                                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 1 5" : "0 0 0.2 0.666667"}>
                                                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "M0.5 0.5V4.5" : "M0.1 0.1V0.566667"} id="Vector" stroke={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "var(--stroke-0, black)" : "var(--stroke-0, #6B7280)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth={isDefault ? "0.2" : undefined} />
                                                            </svg>
                                                          </div>
                                                        </div>
                                                        <div className="absolute bottom-3/4 left-[33.33%] right-[66.67%] top-[8.33%]" data-name="Vector">
                                                          <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-12.5%_-0.5px]" : "inset-[-21.43%_-0.1px]"}`}>
                                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 1 5" : "0 0 0.2 0.666667"}>
                                                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "M0.5 0.5V4.5" : "M0.1 0.1V0.566667"} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth={isDefault ? "0.2" : undefined} />
                                                            </svg>
                                                          </div>
                                                        </div>
                                                        <div className="absolute inset-[41.67%_12.5%_58.33%_12.5%]" data-name="Vector">
                                                          <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-0.5px_-2.78%]" : "inset-[-0.1px_-4.76%]"}`}>
                                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 19 1" : "0 0 2.3 0.2"}>
                                                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "M0.5 0.5H18.5" : "M0.1 0.1H2.2"} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth={isDefault ? "0.2" : undefined} />
                                                            </svg>
                                                          </div>
                                                        </div>
                                                        <div className="absolute inset-[58.33%_66.62%_41.67%_33.33%]" data-name="Vector">
                                                          <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-0.5px_-4999.89%]" : "inset-[-0.1px]"}`}>
                                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 1.01 1" : "0 0 0.201167 0.2"}>
                                                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "M0.5 0.5H0.51" : "M0.1 0.1H0.101167"} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth={isDefault ? "0.2" : undefined} />
                                                            </svg>
                                                          </div>
                                                        </div>
                                                        <div className="absolute bottom-[41.67%] left-1/2 right-[49.96%] top-[58.33%]" data-name="Vector">
                                                          <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-0.5px_-4999.89%]" : "inset-[-0.1px]"}`}>
                                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 1.01 1" : "0 0 0.201167 0.2"}>
                                                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "M0.5 0.5H0.51" : "M0.1 0.1H0.101167"} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth={isDefault ? "0.2" : undefined} />
                                                            </svg>
                                                          </div>
                                                        </div>
                                                        <div className="absolute inset-[58.33%_33.29%_41.67%_66.67%]" data-name="Vector">
                                                          <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-0.5px_-4999.89%]" : "inset-[-0.1px]"}`}>
                                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 1.01 1" : "0 0 0.201167 0.2"}>
                                                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "M0.5 0.5H0.51" : "M0.1 0.1H0.101167"} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth={isDefault ? "0.2" : undefined} />
                                                            </svg>
                                                          </div>
                                                        </div>
                                                        <div className="absolute bottom-1/4 left-[33.33%] right-[66.62%] top-3/4" data-name="Vector">
                                                          <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-0.5px_-4999.89%]" : "inset-[-0.1px]"}`}>
                                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 1.01 1" : "0 0 0.201167 0.2"}>
                                                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "M0.5 0.5H0.51" : "M0.1 0.1H0.101167"} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth={isDefault ? "0.2" : undefined} />
                                                            </svg>
                                                          </div>
                                                        </div>
                                                        <div className="absolute bottom-1/4 left-1/2 right-[49.96%] top-3/4" data-name="Vector">
                                                          <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-0.5px_-4999.89%]" : "inset-[-0.1px]"}`}>
                                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 1.01 1" : "0 0 0.201167 0.2"}>
                                                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "M0.5 0.5H0.51" : "M0.1 0.1H0.101167"} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth={isDefault ? "0.2" : undefined} />
                                                            </svg>
                                                          </div>
                                                        </div>
                                                        <div className="absolute bottom-1/4 left-[66.67%] right-[33.29%] top-3/4" data-name="Vector">
                                                          <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-0.5px_-4999.89%]" : "inset-[-0.1px]"}`}>
                                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 1.01 1" : "0 0 0.201167 0.2"}>
                                                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "M0.5 0.5H0.51" : "M0.1 0.1H0.101167"} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth={isDefault ? "0.2" : undefined} />
                                                            </svg>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                  <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.2px] border-solid inset-0 pointer-events-none" />
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="content-stretch flex gap-[0.8px] items-center relative shrink-0 w-full">
                                  <p className={`not-italic relative shrink-0 text-black whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>Reference No:</p>
                                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Input">
                                    <InputSmall>
                                      <div className="content-stretch flex items-start px-[0.8px] py-px relative shrink-0" data-name="Placeholder">
                                        <p className={`not-italic relative shrink-0 text-[#6366f1] whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>BT/DOC/2026/0874</p>
                                      </div>
                                    </InputSmall>
                                  </div>
                                </div>
                              </div>
                              <div className="relative rounded-[4px] shrink-0" data-name="Component 39">
                                <div className="flex flex-row items-end justify-center size-full">
                                  <div className="content-stretch flex gap-[1.6px] items-end justify-center p-[1.2px] relative">
                                    <div className="content-stretch flex flex-col gap-[0.8px] items-start justify-center relative shrink-0 w-[43px]">
                                      <p className={`not-italic relative shrink-0 text-black whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>To,</p>
                                      <NavPanelForCreditNoteInput>
                                        <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                          <div className="content-stretch flex items-start p-[1.6px] relative shrink-0" data-name="Placeholder">
                                            <p className={`not-italic relative shrink-0 text-[#6b7280] whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>Bank Representative</p>
                                          </div>
                                        </div>
                                      </NavPanelForCreditNoteInput>
                                      <NavPanelForCreditNoteInput>
                                        <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                          <div className="content-stretch flex items-start p-[1.6px] relative shrink-0" data-name="Placeholder">
                                            <p className={`not-italic relative shrink-0 text-[#6b7280] whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>Hdfc</p>
                                          </div>
                                        </div>
                                      </NavPanelForCreditNoteInput>
                                      <NavPanelForCreditNoteInput>
                                        <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                          <div className="content-stretch flex items-start p-[1.6px] relative shrink-0" data-name="Placeholder">
                                            <p className={`not-italic relative shrink-0 text-[#6b7280] whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>Branch Name</p>
                                          </div>
                                        </div>
                                      </NavPanelForCreditNoteInput>
                                      <NavPanelForCreditNoteInput>
                                        <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                          <div className="content-stretch flex items-start p-[1.6px] relative shrink-0" data-name="Placeholder">
                                            <p className={`not-italic relative shrink-0 text-[#6b7280] whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>Address</p>
                                          </div>
                                        </div>
                                      </NavPanelForCreditNoteInput>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="relative rounded-[4px] shrink-0 w-full">
                                <div className="flex flex-row items-center justify-center size-full">
                                  <div className="content-stretch flex items-center justify-center p-[1.2px] relative w-full">
                                    <p className={`flex-[1_0_0] min-h-px min-w-px not-italic relative text-black ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[0] text-[0px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>
                                      {isCollapaseOrCnDetailsOrRecipientDetailsOrItems && (
                                        <>
                                          <span className="font-['Inter:Bold',sans-serif] font-bold leading-[16px] text-[12px] tracking-[0.06px]">Subject:</span>
                                          <span className="leading-[3.2px] text-[2.4px]">{` Request for Account Statement`}</span>
                                        </>
                                      )}
                                      {isDefault && "Subject: Request for Account Statement"}
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="relative rounded-[4px] shrink-0 w-full">
                                <div className="flex flex-row items-center justify-center size-full">
                                  <div className="content-stretch flex items-center justify-center p-[1.2px] relative w-full">
                                    <p className={`flex-[1_0_0] min-h-px min-w-px not-italic relative text-black ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Bold",sans-serif] font-bold leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>Dear Sir/Madam,</p>
                                  </div>
                                </div>
                              </div>
                              <div className="content-stretch flex flex-col gap-[2px] items-start p-[1.2px] relative rounded-[4px] shrink-0 w-[92.2px]">
                                <div aria-hidden={isDefault ? "true" : undefined} className={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "content-stretch flex flex-col gap-[1.2px] items-start relative shrink-0 w-full" : "absolute border-[#e5e7eb] border-[0.2px] border-dashed inset-0 pointer-events-none rounded-[4px]"}>
                                  {isCollapaseOrCnDetailsOrRecipientDetailsOrItems && (
                                    <>
                                      <Text3 text="We," />
                                      <Helper7 text="Account No." text1="with your branch." />
                                    </>
                                  )}
                                </div>
                                <div className={`content-stretch flex flex-col items-start relative shrink-0 w-full ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "gap-[0.8px]" : "gap-[1.2px]"}`}>
                                  <div className="content-stretch flex gap-[0.8px] items-center relative shrink-0 w-full">
                                    <p className={`not-italic relative shrink-0 text-black whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>{isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "We are a registered business entity under GSTIN," : "We,"}</p>
                                    <Input>
                                      <div className="content-stretch flex items-start px-[0.8px] py-[0.4px] relative shrink-0" data-name="Placeholder">
                                        <p className={`not-italic relative shrink-0 text-[#6366f1] whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>{isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "36AAECA1234F1Z2" : "Aiyug Technologies Private Limited"}</p>
                                      </div>
                                    </Input>
                                    {isDefault && <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[0.8px] not-italic relative shrink-0 text-[0.56px] text-black text-center tracking-[0.0028px] whitespace-nowrap">{`, are maintaining a Current Account `}</p>}
                                  </div>
                                  {isCollapaseOrCnDetailsOrRecipientDetailsOrItems && <p className="font-['Inter:Medium','Noto_Sans:Medium',sans-serif] font-medium leading-[3.2px] not-italic relative shrink-0 text-[2.4px] text-black tracking-[0.012px] w-full">{`engaged in providing technology and consulting services. `}</p>}
                                  {isDefault && (
                                    <div className="content-stretch flex gap-[1.6px] items-center relative shrink-0 w-full">
                                      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[0.8px] not-italic relative shrink-0 text-[0.56px] text-black text-center tracking-[0.0028px] whitespace-nowrap">Account No.</p>
                                      <Input>
                                        <div className="content-stretch flex items-start px-[0.8px] py-[0.4px] relative shrink-0" data-name="Placeholder">
                                          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[0.8px] not-italic relative shrink-0 text-[#6366f1] text-[0.56px] text-center tracking-[0.0028px] whitespace-nowrap">Enter your bank account number</p>
                                        </div>
                                      </Input>
                                      <p className="font-['Inter:Semi_Bold','Noto_Sans:SemiBold',sans-serif] font-semibold leading-[0.8px] not-italic relative shrink-0 text-[0.56px] text-black text-center tracking-[0.0028px] whitespace-nowrap">with your branch.</p>
                                    </div>
                                  )}
                                </div>
                                <div className={`content-stretch flex flex-col gap-[0.8px] items-start relative shrink-0 w-full ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "font-medium not-italic text-black" : ""}`}>
                                  <div className={`content-stretch flex relative shrink-0 ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "items-start whitespace-nowrap" : "gap-[0.8px] items-center w-full"}`}>
                                    <p className={`relative shrink-0 ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium","Noto_Sans:Medium",sans-serif] leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] not-italic text-[0.56px] text-black text-center tracking-[0.0028px] whitespace-nowrap'}`}>{isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "We request you to kindly provide us with a detailed account statement " : "We are a registered business entity under GSTIN,"}</p>
                                    {isCollapaseOrCnDetailsOrRecipientDetailsOrItems && <p className="font-['Inter:Medium',sans-serif] leading-[3.173px] relative shrink-0 text-[2px] tracking-[0.01px]">,</p>}
                                    {isDefault && (
                                      <Input>
                                        <div className="content-stretch flex items-start px-[0.8px] py-[0.4px] relative shrink-0" data-name="Placeholder">
                                          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[0.8px] not-italic relative shrink-0 text-[#6366f1] text-[0.56px] text-center tracking-[0.0028px] whitespace-nowrap">36AAECA1234F1Z2</p>
                                        </div>
                                      </Input>
                                    )}
                                  </div>
                                  <p className={`relative shrink-0 ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium","Noto_Sans:Medium",sans-serif] leading-[3.2px] min-w-full text-[2.4px] tracking-[0.012px] w-[min-content]' : 'font-["Inter:Semi_Bold","Noto_Sans:SemiBold",sans-serif] font-semibold leading-[0.8px] not-italic text-[0.56px] text-black text-center tracking-[0.0028px] w-full'}`}>{isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "for the period from 01 April 2025 to 31 March 2026 , for audit and statutory compliance purposes. " : "engaged in providing technology and consulting services. "}</p>
                                </div>
                                {isCollapaseOrCnDetailsOrRecipientDetailsOrItems && <p className="font-['Inter:Medium',sans-serif] font-medium leading-[3.2px] not-italic relative shrink-0 text-[2.4px] text-black tracking-[0.012px] w-full">This declaration is made voluntarily and truthfully to support the license application.</p>}
                                {isDefault && (
                                  <>
                                    <div className="content-stretch flex flex-col font-semibold gap-[0.8px] items-start leading-[0.8px] not-italic relative shrink-0 text-[0.56px] text-black text-center tracking-[0.0028px] w-full">
                                      <div className="content-stretch flex items-start relative shrink-0 whitespace-nowrap">
                                        <p className="font-['Inter:Semi_Bold','Noto_Sans:SemiBold',sans-serif] relative shrink-0">{`We request you to kindly provide us with a detailed account statement `}</p>
                                        <p className="font-['Inter:Semi_Bold',sans-serif] relative shrink-0">,</p>
                                      </div>
                                      <p className="font-['Inter:Semi_Bold','Noto_Sans:SemiBold',sans-serif] min-w-full relative shrink-0 w-[min-content]">{`for the period from 01 April 2025 to 31 March 2026 , for audit and statutory compliance purposes. `}</p>
                                    </div>
                                    <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[0.8px] not-italic relative shrink-0 text-[0.56px] text-black text-center tracking-[0.0028px] w-full">This declaration is made voluntarily and truthfully to support the license application.</p>
                                  </>
                                )}
                              </div>
                              <div className="content-stretch flex flex-col items-start p-[1.2px] relative rounded-[4px] shrink-0 w-[92.2px]">
                                <div className="content-stretch flex items-center relative shrink-0 w-full">
                                  <p className={`not-italic relative shrink-0 text-black whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>{`Thanking You , `}</p>
                                </div>
                                <div className="content-stretch flex gap-[0.8px] items-center relative shrink-0 w-full">
                                  <p className={`not-italic relative shrink-0 text-black whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>Yours Faithfully ,</p>
                                  <div className="h-[4.4px] shrink-0 w-[20.8px]" data-name="Input" />
                                </div>
                              </div>
                              <div className="bg-white relative rounded-[4px] shrink-0 w-[92.2px]">
                                <div className="content-stretch flex flex-col items-start p-[1.2px] relative w-full">
                                  <div className="content-stretch flex items-center relative shrink-0 w-full">
                                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Input">
                                      <div className="content-stretch flex flex-col gap-[1.6px] items-start relative shrink-0" data-name="_input-small">
                                        <Input1>
                                          <div className="content-stretch flex items-start px-[0.8px] py-px relative shrink-0" data-name="Placeholder">
                                            <p className={`not-italic relative shrink-0 text-[#6366f1] whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Italianno:Regular",sans-serif] leading-[normal] text-[3.2px] tracking-[0.016px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>Bhasker Rao</p>
                                          </div>
                                        </Input1>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="content-stretch flex items-center relative shrink-0 w-full">
                                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Input">
                                      <div className="content-stretch flex flex-col gap-[1.6px] items-start relative shrink-0" data-name="_input-small">
                                        <Input1>
                                          <div className="content-stretch flex items-start px-[0.8px] py-px relative shrink-0" data-name="Placeholder">
                                            <p className={`not-italic relative shrink-0 text-[#6366f1] whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>Bhasker Rao</p>
                                          </div>
                                        </Input1>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="content-stretch flex items-center relative shrink-0 w-full">
                                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Input">
                                      <div className="content-stretch flex flex-col gap-[1.6px] items-start relative shrink-0" data-name="_input-small">
                                        <Input1>
                                          <div className="content-stretch flex items-start px-[0.8px] py-px relative shrink-0" data-name="Placeholder">
                                            <p className={`not-italic relative shrink-0 text-[#6366f1] whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>Proprietor</p>
                                          </div>
                                        </Input1>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="content-stretch flex items-center relative shrink-0 w-full">
                                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Input">
                                      <div className="content-stretch flex flex-col gap-[1.6px] items-start relative shrink-0" data-name="_input-small">
                                        <Input1>
                                          <div className="content-stretch flex items-start px-[0.8px] py-px relative shrink-0" data-name="Placeholder">
                                            <p className={`not-italic relative shrink-0 text-[#6366f1] whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>+91-836903270</p>
                                          </div>
                                        </Input1>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="content-stretch flex items-center relative shrink-0 w-full">
                                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Input">
                                      <div className="content-stretch flex flex-col gap-[1.6px] items-start relative shrink-0" data-name="_input-small">
                                        <Input1>
                                          <div className="content-stretch flex items-start px-[0.8px] py-px relative shrink-0" data-name="Placeholder">
                                            <p className={`not-italic relative shrink-0 text-[#6366f1] whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>bhasker.rao@gmail.com</p>
                                          </div>
                                        </Input1>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <p className={`not-italic relative shrink-0 text-[#363637] whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[2.56px] text-[1.6px] tracking-[0.008px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>Page 1/1 This is a digitally signed document.</p>
                          </div>
                        </div>
                      </div>
                      <div aria-hidden="true" className="absolute border-4 border-[#dbeafe] border-solid inset-[-4px] pointer-events-none rounded-[5.2px] shadow-[0px_0px_0px_0.8px_rgba(59,130,246,0.25)]" />
                    </div>
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
                      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.07px] whitespace-nowrap">1</p>
                      <div className="overflow-clip relative shrink-0 size-[14px]" data-name="more-horizontal">
                        <div className="absolute inset-[45.83%]" data-name="Vector">
                          <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-25%]" : "inset-[-42.86%]"}`}>
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 3 3" : "0 0 2.16667 2.16667"}>
                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? svgPaths.p31427a00 : svgPaths.p17b77c80} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </div>
                        </div>
                        <div className="absolute bottom-[45.83%] left-3/4 right-[16.67%] top-[45.83%]" data-name="Vector">
                          <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-25%]" : "inset-[-42.86%]"}`}>
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 3 3" : "0 0 2.16667 2.16667"}>
                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? svgPaths.p31427a00 : svgPaths.p17b77c80} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </div>
                        </div>
                        <div className="absolute bottom-[45.83%] left-[16.67%] right-3/4 top-[45.83%]" data-name="Vector">
                          <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-25%]" : "inset-[-42.86%]"}`}>
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 3 3" : "0 0 2.16667 2.16667"}>
                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? svgPaths.p31427a00 : svgPaths.p17b77c80} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[20px] isolate items-start p-[20px] relative shrink-0 w-[159.2px]" data-name="Body">
                  <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0 w-[119.2px] z-[1]">
                    <div className="bg-white h-[168.4px] relative rounded-[1.2px] shrink-0 w-[120px]" data-name="Letter to bank - 1ST Draft">
                      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
                        <div className="content-stretch flex flex-col gap-[1.937px] items-center p-[4.8px] relative size-full">
                          <div className="content-stretch flex flex-col gap-[3.2px] items-center relative rounded-[2.542px] shrink-0 w-[92.2px]">
                            <div className="content-stretch flex flex-col gap-[1.6px] items-start relative shrink-0 w-full">
                              <div className="relative shrink-0 w-[92.2px]" data-name="Component 41">
                                <div aria-hidden="true" className="absolute border-[#6366f1] border-b-[0.3px] border-solid inset-0 pointer-events-none" />
                                <div className="flex flex-row items-center size-full">
                                  <div className="content-stretch flex gap-[1.6px] items-center relative w-full">
                                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[1.04px] items-start min-h-px min-w-px relative">
                                      <p className={`font-["Inter:Semi_Bold",sans-serif] font-semibold not-italic relative shrink-0 text-black whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "leading-[3.2px] text-[2.4px] tracking-[0.012px]" : "leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]"}`}>Aiyug Beyondtax Pvt Ltd</p>
                                      <div className="content-stretch flex gap-[0.441px] items-start relative shrink-0">
                                        <p className={`not-italic relative shrink-0 text-[#6b7280] whitespace-pre ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Regular",sans-serif] font-normal leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>
                                          {`Floor 8 Hi-Tech City, `}
                                          <br aria-hidden="true" />
                                          {`Hyderabad,  Telangana-India, 500036`}
                                        </p>
                                      </div>
                                      <div className="content-stretch flex gap-[1.2px] items-start relative shrink-0">
                                        <div className="content-stretch flex items-center justify-center pr-[0.8px] relative shrink-0">
                                          <div aria-hidden="true" className="absolute border-[#6b7280] border-r-[0.1px] border-solid inset-0 pointer-events-none" />
                                          <p className={`not-italic relative shrink-0 text-black whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>GSTIN 12ABCDE345E</p>
                                        </div>
                                        <div className="content-stretch flex items-center justify-center px-[0.8px] relative shrink-0">
                                          <div aria-hidden="true" className="absolute border-[#6b7280] border-r-[0.1px] border-solid inset-0 pointer-events-none" />
                                          <p className={`leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[0px] whitespace-pre ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium text-[12px] tracking-[0.012px] tracking-[0.06px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold text-[2.8px] text-center tracking-[0.0028px] tracking-[0.014px]'}`}>
                                            <span className={`text-black ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "leading-[16px]" : "leading-[4px]"}`}>Mobile</span>
                                            <span className={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "leading-[16px]" : "leading-[4px]"}>{`  +91 9876543210`}</span>
                                          </p>
                                        </div>
                                        <p className={`leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[0px] whitespace-pre ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium text-[12px] tracking-[0.012px] tracking-[0.06px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold text-[2.8px] text-center tracking-[0.0028px] tracking-[0.014px]'}`}>
                                          <span className={`text-black ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "leading-[16px]" : "leading-[4px]"}`}>Email</span>
                                          <span className={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "leading-[16px]" : "leading-[4px]"}>{`  info@aiyug.com`}</span>
                                        </p>
                                      </div>
                                    </div>
                                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
                                      <div className="col-1 h-[15.8px] ml-0 mt-0 rounded-[50px] row-1 w-[14.871px]" />
                                      <div className="col-1 h-[8.759px] ml-[2.87px] mt-[3.48px] relative row-1 w-[9.153px]">
                                        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 45.7644 43.7948" : "0 0 9.15308 8.75896"}>
                                          <g id="Group 21">
                                            <g id="Group 18">
                                              <g id="Group 17">
                                                <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? svgPaths.pe1b61b0 : svgPaths.p16e0aa00} fill="var(--fill-0, #6366F1)" id="Union" />
                                              </g>
                                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? svgPaths.p2c2e7500 : svgPaths.p19e39300} fill="var(--fill-0, #6366F1)" id="Subtract" />
                                            </g>
                                            <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? svgPaths.pcd83100 : svgPaths.p10a9f00} fill="var(--fill-0, #272727)" id="Ellipse 9" />
                                          </g>
                                        </svg>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="content-stretch flex flex-col gap-[1.6px] items-start px-[1.2px] relative rounded-[4px] shrink-0 w-[92.2px]">
                                <div className="content-stretch flex gap-[0.8px] items-center relative shrink-0 w-full">
                                  <p className={`not-italic relative shrink-0 text-black whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>Date:</p>
                                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-[22.4px]" data-name="Input">
                                    <div className="relative shrink-0" data-name="Input">
                                      <div className="content-stretch flex flex-col items-start relative">
                                        <div className="relative shrink-0" data-name="Input">
                                          <div className="content-stretch flex flex-col items-start relative">
                                            <div className="relative shrink-0" data-name="_input-small">
                                              <div className="content-stretch flex flex-col gap-[1.6px] items-start relative">
                                                <div className="bg-white relative shrink-0" data-name="Input">
                                                  <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit]">
                                                    <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                                      <div className="content-stretch flex items-start p-[1.6px] relative shrink-0" data-name="Placeholder">
                                                        <p className={`not-italic relative shrink-0 text-[#6366f1] whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>01-12-2025</p>
                                                      </div>
                                                    </div>
                                                    <div className="content-stretch flex gap-[1.6px] items-center p-[1.6px] relative shrink-0" data-name="Trailing">
                                                      <div className="overflow-clip relative shrink-0 size-[2.8px]" data-name="calendar-days">
                                                        <div className="absolute inset-[16.67%_12.5%_8.33%_12.5%]" data-name="Vector">
                                                          <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-2.78%]" : "inset-[-4.76%]"}`}>
                                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 19 19" : "0 0 2.3 2.3"}>
                                                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? svgPaths.p5055500 : svgPaths.p234bdf30} id="Vector" stroke={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "var(--stroke-0, black)" : "var(--stroke-0, #6B7280)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth={isDefault ? "0.2" : undefined} />
                                                            </svg>
                                                          </div>
                                                        </div>
                                                        <div className="absolute bottom-3/4 left-[66.67%] right-[33.33%] top-[8.33%]" data-name="Vector">
                                                          <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-12.5%_-0.5px]" : "inset-[-21.43%_-0.1px]"}`}>
                                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 1 5" : "0 0 0.2 0.666667"}>
                                                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "M0.5 0.5V4.5" : "M0.1 0.1V0.566667"} id="Vector" stroke={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "var(--stroke-0, black)" : "var(--stroke-0, #6B7280)"} strokeLinecap="round" strokeLinejoin="round" strokeWidth={isDefault ? "0.2" : undefined} />
                                                            </svg>
                                                          </div>
                                                        </div>
                                                        <div className="absolute bottom-3/4 left-[33.33%] right-[66.67%] top-[8.33%]" data-name="Vector">
                                                          <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-12.5%_-0.5px]" : "inset-[-21.43%_-0.1px]"}`}>
                                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 1 5" : "0 0 0.2 0.666667"}>
                                                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "M0.5 0.5V4.5" : "M0.1 0.1V0.566667"} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth={isDefault ? "0.2" : undefined} />
                                                            </svg>
                                                          </div>
                                                        </div>
                                                        <div className="absolute inset-[41.67%_12.5%_58.33%_12.5%]" data-name="Vector">
                                                          <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-0.5px_-2.78%]" : "inset-[-0.1px_-4.76%]"}`}>
                                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 19 1" : "0 0 2.3 0.2"}>
                                                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "M0.5 0.5H18.5" : "M0.1 0.1H2.2"} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth={isDefault ? "0.2" : undefined} />
                                                            </svg>
                                                          </div>
                                                        </div>
                                                        <div className="absolute inset-[58.33%_66.62%_41.67%_33.33%]" data-name="Vector">
                                                          <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-0.5px_-4999.89%]" : "inset-[-0.1px]"}`}>
                                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 1.01 1" : "0 0 0.201167 0.2"}>
                                                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "M0.5 0.5H0.51" : "M0.1 0.1H0.101167"} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth={isDefault ? "0.2" : undefined} />
                                                            </svg>
                                                          </div>
                                                        </div>
                                                        <div className="absolute bottom-[41.67%] left-1/2 right-[49.96%] top-[58.33%]" data-name="Vector">
                                                          <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-0.5px_-4999.89%]" : "inset-[-0.1px]"}`}>
                                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 1.01 1" : "0 0 0.201167 0.2"}>
                                                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "M0.5 0.5H0.51" : "M0.1 0.1H0.101167"} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth={isDefault ? "0.2" : undefined} />
                                                            </svg>
                                                          </div>
                                                        </div>
                                                        <div className="absolute inset-[58.33%_33.29%_41.67%_66.67%]" data-name="Vector">
                                                          <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-0.5px_-4999.89%]" : "inset-[-0.1px]"}`}>
                                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 1.01 1" : "0 0 0.201167 0.2"}>
                                                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "M0.5 0.5H0.51" : "M0.1 0.1H0.101167"} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth={isDefault ? "0.2" : undefined} />
                                                            </svg>
                                                          </div>
                                                        </div>
                                                        <div className="absolute bottom-1/4 left-[33.33%] right-[66.62%] top-3/4" data-name="Vector">
                                                          <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-0.5px_-4999.89%]" : "inset-[-0.1px]"}`}>
                                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 1.01 1" : "0 0 0.201167 0.2"}>
                                                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "M0.5 0.5H0.51" : "M0.1 0.1H0.101167"} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth={isDefault ? "0.2" : undefined} />
                                                            </svg>
                                                          </div>
                                                        </div>
                                                        <div className="absolute bottom-1/4 left-1/2 right-[49.96%] top-3/4" data-name="Vector">
                                                          <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-0.5px_-4999.89%]" : "inset-[-0.1px]"}`}>
                                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 1.01 1" : "0 0 0.201167 0.2"}>
                                                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "M0.5 0.5H0.51" : "M0.1 0.1H0.101167"} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth={isDefault ? "0.2" : undefined} />
                                                            </svg>
                                                          </div>
                                                        </div>
                                                        <div className="absolute bottom-1/4 left-[66.67%] right-[33.29%] top-3/4" data-name="Vector">
                                                          <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-0.5px_-4999.89%]" : "inset-[-0.1px]"}`}>
                                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 1.01 1" : "0 0 0.201167 0.2"}>
                                                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "M0.5 0.5H0.51" : "M0.1 0.1H0.101167"} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth={isDefault ? "0.2" : undefined} />
                                                            </svg>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                  <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.2px] border-solid inset-0 pointer-events-none" />
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="content-stretch flex gap-[0.8px] items-center relative shrink-0 w-full">
                                  <p className={`not-italic relative shrink-0 text-black whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>Reference No:</p>
                                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Input">
                                    <InputSmall>
                                      <div className="content-stretch flex items-start px-[0.8px] py-px relative shrink-0" data-name="Placeholder">
                                        <p className={`not-italic relative shrink-0 text-[#6366f1] whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>BT/DOC/2026/0874</p>
                                      </div>
                                    </InputSmall>
                                  </div>
                                </div>
                              </div>
                              <div className="relative rounded-[4px] shrink-0" data-name="Component 39">
                                <div className="flex flex-row items-end justify-center size-full">
                                  <div className="content-stretch flex gap-[1.6px] items-end justify-center p-[1.2px] relative">
                                    <div className="content-stretch flex flex-col gap-[0.8px] items-start justify-center relative shrink-0 w-[43px]">
                                      <p className={`not-italic relative shrink-0 text-black whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>To,</p>
                                      <NavPanelForCreditNoteInput>
                                        <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                          <div className="content-stretch flex items-start p-[1.6px] relative shrink-0" data-name="Placeholder">
                                            <p className={`not-italic relative shrink-0 text-[#6b7280] whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>Bank Representative</p>
                                          </div>
                                        </div>
                                      </NavPanelForCreditNoteInput>
                                      <NavPanelForCreditNoteInput>
                                        <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                          <div className="content-stretch flex items-start p-[1.6px] relative shrink-0" data-name="Placeholder">
                                            <p className={`not-italic relative shrink-0 text-[#6b7280] whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>Hdfc</p>
                                          </div>
                                        </div>
                                      </NavPanelForCreditNoteInput>
                                      <NavPanelForCreditNoteInput>
                                        <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                          <div className="content-stretch flex items-start p-[1.6px] relative shrink-0" data-name="Placeholder">
                                            <p className={`not-italic relative shrink-0 text-[#6b7280] whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>Branch Name</p>
                                          </div>
                                        </div>
                                      </NavPanelForCreditNoteInput>
                                      <NavPanelForCreditNoteInput>
                                        <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                          <div className="content-stretch flex items-start p-[1.6px] relative shrink-0" data-name="Placeholder">
                                            <p className={`not-italic relative shrink-0 text-[#6b7280] whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>Address</p>
                                          </div>
                                        </div>
                                      </NavPanelForCreditNoteInput>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="relative rounded-[4px] shrink-0 w-full">
                                <div className="flex flex-row items-center justify-center size-full">
                                  <div className="content-stretch flex items-center justify-center p-[1.2px] relative w-full">
                                    <p className={`flex-[1_0_0] min-h-px min-w-px not-italic relative text-black ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[0] text-[0px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>
                                      {isCollapaseOrCnDetailsOrRecipientDetailsOrItems && (
                                        <>
                                          <span className="font-['Inter:Bold',sans-serif] font-bold leading-[16px] text-[12px] tracking-[0.06px]">Subject:</span>
                                          <span className="leading-[3.2px] text-[2.4px]">{` Request for Account Statement`}</span>
                                        </>
                                      )}
                                      {isDefault && "Subject: Request for Account Statement"}
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="relative rounded-[4px] shrink-0 w-full">
                                <div className="flex flex-row items-center justify-center size-full">
                                  <div className="content-stretch flex items-center justify-center p-[1.2px] relative w-full">
                                    <p className={`flex-[1_0_0] min-h-px min-w-px not-italic relative text-black ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Bold",sans-serif] font-bold leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>Dear Sir/Madam,</p>
                                  </div>
                                </div>
                              </div>
                              <div className="content-stretch flex flex-col gap-[2px] items-start p-[1.2px] relative rounded-[4px] shrink-0 w-[92.2px]">
                                <div aria-hidden={isDefault ? "true" : undefined} className={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "content-stretch flex flex-col gap-[1.2px] items-start relative shrink-0 w-full" : "absolute border-[#e5e7eb] border-[0.2px] border-dashed inset-0 pointer-events-none rounded-[4px]"}>
                                  {isCollapaseOrCnDetailsOrRecipientDetailsOrItems && (
                                    <>
                                      <Text3 text="We," />
                                      <Helper7 text="Account No." text1="with your branch." />
                                    </>
                                  )}
                                </div>
                                <div className={`content-stretch flex flex-col items-start relative shrink-0 w-full ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "gap-[0.8px]" : "gap-[1.2px]"}`}>
                                  <div className="content-stretch flex gap-[0.8px] items-center relative shrink-0 w-full">
                                    <p className={`not-italic relative shrink-0 text-black whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>{isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "We are a registered business entity under GSTIN," : "We,"}</p>
                                    <Input>
                                      <div className="content-stretch flex items-start px-[0.8px] py-[0.4px] relative shrink-0" data-name="Placeholder">
                                        <p className={`not-italic relative shrink-0 text-[#6366f1] whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>{isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "36AAECA1234F1Z2" : "Aiyug Technologies Private Limited"}</p>
                                      </div>
                                    </Input>
                                    {isDefault && <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[0.8px] not-italic relative shrink-0 text-[0.56px] text-black text-center tracking-[0.0028px] whitespace-nowrap">{`, are maintaining a Current Account `}</p>}
                                  </div>
                                  {isCollapaseOrCnDetailsOrRecipientDetailsOrItems && <p className="font-['Inter:Medium','Noto_Sans:Medium',sans-serif] font-medium leading-[3.2px] not-italic relative shrink-0 text-[2.4px] text-black tracking-[0.012px] w-full">{`engaged in providing technology and consulting services. `}</p>}
                                  {isDefault && (
                                    <div className="content-stretch flex gap-[1.6px] items-center relative shrink-0 w-full">
                                      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[0.8px] not-italic relative shrink-0 text-[0.56px] text-black text-center tracking-[0.0028px] whitespace-nowrap">Account No.</p>
                                      <Input>
                                        <div className="content-stretch flex items-start px-[0.8px] py-[0.4px] relative shrink-0" data-name="Placeholder">
                                          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[0.8px] not-italic relative shrink-0 text-[#6366f1] text-[0.56px] text-center tracking-[0.0028px] whitespace-nowrap">Enter your bank account number</p>
                                        </div>
                                      </Input>
                                      <p className="font-['Inter:Semi_Bold','Noto_Sans:SemiBold',sans-serif] font-semibold leading-[0.8px] not-italic relative shrink-0 text-[0.56px] text-black text-center tracking-[0.0028px] whitespace-nowrap">with your branch.</p>
                                    </div>
                                  )}
                                </div>
                                <div className={`content-stretch flex flex-col gap-[0.8px] items-start relative shrink-0 w-full ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "font-medium not-italic text-black" : ""}`}>
                                  <div className={`content-stretch flex relative shrink-0 ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "items-start whitespace-nowrap" : "gap-[0.8px] items-center w-full"}`}>
                                    <p className={`relative shrink-0 ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium","Noto_Sans:Medium",sans-serif] leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] not-italic text-[0.56px] text-black text-center tracking-[0.0028px] whitespace-nowrap'}`}>{isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "We request you to kindly provide us with a detailed account statement " : "We are a registered business entity under GSTIN,"}</p>
                                    {isCollapaseOrCnDetailsOrRecipientDetailsOrItems && <p className="font-['Inter:Medium',sans-serif] leading-[3.173px] relative shrink-0 text-[2px] tracking-[0.01px]">,</p>}
                                    {isDefault && (
                                      <Input>
                                        <div className="content-stretch flex items-start px-[0.8px] py-[0.4px] relative shrink-0" data-name="Placeholder">
                                          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[0.8px] not-italic relative shrink-0 text-[#6366f1] text-[0.56px] text-center tracking-[0.0028px] whitespace-nowrap">36AAECA1234F1Z2</p>
                                        </div>
                                      </Input>
                                    )}
                                  </div>
                                  <p className={`relative shrink-0 ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium","Noto_Sans:Medium",sans-serif] leading-[3.2px] min-w-full text-[2.4px] tracking-[0.012px] w-[min-content]' : 'font-["Inter:Semi_Bold","Noto_Sans:SemiBold",sans-serif] font-semibold leading-[0.8px] not-italic text-[0.56px] text-black text-center tracking-[0.0028px] w-full'}`}>{isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "for the period from 01 April 2025 to 31 March 2026 , for audit and statutory compliance purposes. " : "engaged in providing technology and consulting services. "}</p>
                                </div>
                                {isCollapaseOrCnDetailsOrRecipientDetailsOrItems && <p className="font-['Inter:Medium',sans-serif] font-medium leading-[3.2px] not-italic relative shrink-0 text-[2.4px] text-black tracking-[0.012px] w-full">This declaration is made voluntarily and truthfully to support the license application.</p>}
                                {isDefault && (
                                  <>
                                    <div className="content-stretch flex flex-col font-semibold gap-[0.8px] items-start leading-[0.8px] not-italic relative shrink-0 text-[0.56px] text-black text-center tracking-[0.0028px] w-full">
                                      <div className="content-stretch flex items-start relative shrink-0 whitespace-nowrap">
                                        <p className="font-['Inter:Semi_Bold','Noto_Sans:SemiBold',sans-serif] relative shrink-0">{`We request you to kindly provide us with a detailed account statement `}</p>
                                        <p className="font-['Inter:Semi_Bold',sans-serif] relative shrink-0">,</p>
                                      </div>
                                      <p className="font-['Inter:Semi_Bold','Noto_Sans:SemiBold',sans-serif] min-w-full relative shrink-0 w-[min-content]">{`for the period from 01 April 2025 to 31 March 2026 , for audit and statutory compliance purposes. `}</p>
                                    </div>
                                    <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[0.8px] not-italic relative shrink-0 text-[0.56px] text-black text-center tracking-[0.0028px] w-full">This declaration is made voluntarily and truthfully to support the license application.</p>
                                  </>
                                )}
                              </div>
                              <div className="content-stretch flex flex-col items-start p-[1.2px] relative rounded-[4px] shrink-0 w-[92.2px]">
                                <div className="content-stretch flex items-center relative shrink-0 w-full">
                                  <p className={`not-italic relative shrink-0 text-black whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>{`Thanking You , `}</p>
                                </div>
                                <div className="content-stretch flex gap-[0.8px] items-center relative shrink-0 w-full">
                                  <p className={`not-italic relative shrink-0 text-black whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>Yours Faithfully ,</p>
                                  <div className="h-[4.4px] shrink-0 w-[20.8px]" data-name="Input" />
                                </div>
                              </div>
                              <div className="bg-white relative rounded-[4px] shrink-0 w-[92.2px]">
                                <div className="content-stretch flex flex-col items-start p-[1.2px] relative w-full">
                                  <div className="content-stretch flex items-center relative shrink-0 w-full">
                                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Input">
                                      <div className="content-stretch flex flex-col gap-[1.6px] items-start relative shrink-0" data-name="_input-small">
                                        <Input1>
                                          <div className="content-stretch flex items-start px-[0.8px] py-px relative shrink-0" data-name="Placeholder">
                                            <p className={`not-italic relative shrink-0 text-[#6366f1] whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Italianno:Regular",sans-serif] leading-[normal] text-[3.2px] tracking-[0.016px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>Bhasker Rao</p>
                                          </div>
                                        </Input1>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="content-stretch flex items-center relative shrink-0 w-full">
                                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Input">
                                      <div className="content-stretch flex flex-col gap-[1.6px] items-start relative shrink-0" data-name="_input-small">
                                        <Input1>
                                          <div className="content-stretch flex items-start px-[0.8px] py-px relative shrink-0" data-name="Placeholder">
                                            <p className={`not-italic relative shrink-0 text-[#6366f1] whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>Bhasker Rao</p>
                                          </div>
                                        </Input1>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="content-stretch flex items-center relative shrink-0 w-full">
                                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Input">
                                      <div className="content-stretch flex flex-col gap-[1.6px] items-start relative shrink-0" data-name="_input-small">
                                        <Input1>
                                          <div className="content-stretch flex items-start px-[0.8px] py-px relative shrink-0" data-name="Placeholder">
                                            <p className={`not-italic relative shrink-0 text-[#6366f1] whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>Proprietor</p>
                                          </div>
                                        </Input1>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="content-stretch flex items-center relative shrink-0 w-full">
                                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Input">
                                      <div className="content-stretch flex flex-col gap-[1.6px] items-start relative shrink-0" data-name="_input-small">
                                        <Input1>
                                          <div className="content-stretch flex items-start px-[0.8px] py-px relative shrink-0" data-name="Placeholder">
                                            <p className={`not-italic relative shrink-0 text-[#6366f1] whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>+91-836903270</p>
                                          </div>
                                        </Input1>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="content-stretch flex items-center relative shrink-0 w-full">
                                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Input">
                                      <div className="content-stretch flex flex-col gap-[1.6px] items-start relative shrink-0" data-name="_input-small">
                                        <Input1>
                                          <div className="content-stretch flex items-start px-[0.8px] py-px relative shrink-0" data-name="Placeholder">
                                            <p className={`not-italic relative shrink-0 text-[#6366f1] whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[3.2px] text-[2.4px] tracking-[0.012px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>bhasker.rao@gmail.com</p>
                                          </div>
                                        </Input1>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <p className={`not-italic relative shrink-0 text-[#363637] whitespace-nowrap ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? 'font-["Inter:Medium",sans-serif] font-medium leading-[2.56px] text-[1.6px] tracking-[0.008px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[0.8px] text-[0.56px] text-center tracking-[0.0028px]'}`}>Page 1/1 This is a digitally signed document.</p>
                          </div>
                        </div>
                      </div>
                      <div aria-hidden="true" className="absolute border-4 border-[#dbeafe] border-solid inset-[-4px] pointer-events-none rounded-[5.2px] shadow-[0px_0px_0px_0.8px_rgba(59,130,246,0.25)]" />
                    </div>
                    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
                      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.07px] whitespace-nowrap">2</p>
                      <div className="absolute left-[16px] overflow-clip size-[14px] top-[7.5px]" data-name="more-horizontal">
                        <div className="absolute inset-[45.83%]" data-name="Vector">
                          <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-25%]" : "inset-[-42.86%]"}`}>
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 3 3" : "0 0 2.16667 2.16667"}>
                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? svgPaths.p31427a00 : svgPaths.p17b77c80} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </div>
                        </div>
                        <div className="absolute bottom-[45.83%] left-3/4 right-[16.67%] top-[45.83%]" data-name="Vector">
                          <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-25%]" : "inset-[-42.86%]"}`}>
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 3 3" : "0 0 2.16667 2.16667"}>
                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? svgPaths.p31427a00 : svgPaths.p17b77c80} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </div>
                        </div>
                        <div className="absolute bottom-[45.83%] left-[16.67%] right-3/4 top-[45.83%]" data-name="Vector">
                          <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-25%]" : "inset-[-42.86%]"}`}>
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 3 3" : "0 0 2.16667 2.16667"}>
                              <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? svgPaths.p31427a00 : svgPaths.p17b77c80} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
            </div>
            <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="Dropdown">
              <div className="relative shrink-0 w-full" data-name="Content">
                <div className="flex flex-row items-center size-full">
                  <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                    <NavPanelForCreditNoteInlineText text="Structure" />
                    <div className="flex items-center justify-center relative shrink-0">
                      <div className="-scale-y-100 flex-none rotate-180">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative size-[20px]" data-name="Icon">
                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevrons-down-up">
                            <div className="absolute inset-[62.5%_29.17%_16.67%_29.17%]" data-name="Vector">
                              <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-10%_-5%]" : "inset-[-15%_-7.5%]"}`}>
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 11 6" : "0 0 7.66667 4.33333"}>
                                  <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "M0.5 5.5L5.5 0.5L10.5 5.5" : svgPaths.p309e1900} id="Vector" stroke={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "var(--stroke-0, black)" : "var(--stroke-0, #1F2937)"} strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute inset-[16.67%_29.17%_62.5%_29.17%]" data-name="Vector">
                              <div className={`absolute ${isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "inset-[-10%_-5%]" : "inset-[-15%_-7.5%]"}`}>
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "0 0 11 6" : "0 0 7.66667 4.33333"}>
                                  <path d={isCollapaseOrCnDetailsOrRecipientDetailsOrItems ? "M0.5 0.5L5.5 5.5L10.5 0.5" : svgPaths.p37f14980} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`relative shrink-0 w-full ${isCnDetails ? "bg-[#f3f4f6] content-stretch flex flex-col gap-[6px] items-start rounded-[8px]" : isCollapaseOrRecipientDetailsOrItems ? "" : "content-stretch flex flex-col gap-[6px] items-start rounded-[8px]"}`}>
                {isCollapaseOrCnDetailsOrRecipientDetailsOrItems && (
                  <div aria-hidden={isCnDetails ? "true" : undefined} className={isCnDetails ? "absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" : "content-stretch flex flex-col items-start px-[12px] relative w-full"}>
                    {isCollapaseOrRecipientDetailsOrItems && (
                      <div className="content-stretch flex flex-col gap-[6px] items-start relative rounded-[8px] shrink-0 w-full">
                        <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="_nav-active-link">
                          <div className="relative shrink-0 w-full" data-name="Content">
                            <div className="flex flex-row items-center size-full">
                              <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                                <div className="flex items-center justify-center relative shrink-0">
                                  <div className="flex-none rotate-180">
                                    <div className="content-stretch flex items-center justify-center overflow-clip relative size-[20px]" data-name="Icon">
                                      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                                        <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                                          <div className="absolute inset-[-8.33%_-4.17%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
                                              <path d="M12.5 6.5L6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                                  <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                                    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="hash">
                                      <div className="absolute inset-[37.5%_16.67%_62.5%_16.67%]" data-name="Vector">
                                        <div className="absolute inset-[-0.5px_-3.13%]">
                                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 1">
                                            <path d="M0.5 0.5H16.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                          </svg>
                                        </div>
                                      </div>
                                      <div className="absolute inset-[62.5%_16.67%_37.5%_16.67%]" data-name="Vector">
                                        <div className="absolute inset-[-0.5px_-3.13%]">
                                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 1">
                                            <path d="M0.5 0.5H16.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                          </svg>
                                        </div>
                                      </div>
                                      <div className="absolute inset-[12.5%_58.33%_12.5%_33.33%]" data-name="Vector">
                                        <div className="absolute inset-[-2.78%_-25%]">
                                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.00009 19.0001">
                                            <path d={svgPaths.p1837fa98} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                          </svg>
                                        </div>
                                      </div>
                                      <div className="absolute inset-[12.5%_33.33%_12.5%_58.33%]" data-name="Vector">
                                        <div className="absolute inset-[-2.78%_-25%]">
                                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.00009 19.0001">
                                            <path d={svgPaths.p1837fa98} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                          </svg>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#1f2937] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">CN Details</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
                {["Default", "CN Details"].includes(property1) && (
                  <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="_nav-active-link">
                    <div className="relative shrink-0 w-full" data-name="Content">
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                          <div className="flex items-center justify-center relative shrink-0">
                            <div className="-scale-y-100 flex-none rotate-180">
                              <div className="content-stretch flex items-center justify-center overflow-clip relative size-[20px]" data-name="Icon">
                                <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                                  <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                                    <div className={`absolute ${isCnDetails ? "inset-[-8.33%_-4.17%]" : "inset-[-12.5%_-6.25%]"}`}>
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCnDetails ? "0 0 13 7" : "0 0 9 5"}>
                                        <path d={isCnDetails ? "M12.5 6.5L6.5 0.5L0.5 6.5" : "M8.5 4.5L4.5 0.5L0.5 4.5"} id="Vector" stroke={isCnDetails ? "var(--stroke-0, black)" : "var(--stroke-0, #1F2937)"} strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                              <div className="overflow-clip relative shrink-0 size-[16px]" data-name="hash">
                                <div className="absolute inset-[37.5%_16.67%_62.5%_16.67%]" data-name="Vector">
                                  <div className={`absolute ${isCnDetails ? "inset-[-0.5px_-3.13%]" : "inset-[-0.5px_-4.69%]"}`}>
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCnDetails ? "0 0 17 1" : "0 0 11.6667 1"}>
                                      <path d={isCnDetails ? "M0.5 0.5H16.5" : "M0.5 0.5H11.1667"} id="Vector" stroke={isCnDetails ? "var(--stroke-0, black)" : "var(--stroke-0, #1F2937)"} strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute inset-[62.5%_16.67%_37.5%_16.67%]" data-name="Vector">
                                  <div className={`absolute ${isCnDetails ? "inset-[-0.5px_-3.13%]" : "inset-[-0.5px_-4.69%]"}`}>
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCnDetails ? "0 0 17 1" : "0 0 11.6667 1"}>
                                      <path d={isCnDetails ? "M0.5 0.5H16.5" : "M0.5 0.5H11.1667"} id="Vector" stroke={isCnDetails ? "var(--stroke-0, black)" : "var(--stroke-0, #1F2937)"} strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute inset-[12.5%_58.33%_12.5%_33.33%]" data-name="Vector">
                                  <div className={`absolute ${isCnDetails ? "inset-[-2.78%_-25%]" : "inset-[-4.17%_-37.5%]"}`}>
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCnDetails ? "0 0 3.00009 19.0001" : "0 0 2.33342 13.0001"}>
                                      <path d={isCnDetails ? svgPaths.p1837fa98 : svgPaths.p18bd8700} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute inset-[12.5%_33.33%_12.5%_58.33%]" data-name="Vector">
                                  <div className={`absolute ${isCnDetails ? "inset-[-2.78%_-25%]" : "inset-[-4.17%_-37.5%]"}`}>
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isCnDetails ? "0 0 3.00009 19.0001" : "0 0 2.33342 13.0001"}>
                                      <path d={isCnDetails ? svgPaths.p1837fa98 : svgPaths.p18bd8700} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#1f2937] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">CN Details</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {isDefault && (
                  <div className="relative shrink-0 w-full">
                    <div className="content-stretch flex flex-col gap-[2px] items-start pl-[24px] pr-[16px] relative w-full">
                      <div className="relative shrink-0 w-[205px]" data-name="Component 40">
                        <div className="flex flex-row items-center size-full">
                          <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                            <NavPanelForCreditNoteInlineText text="Credit Note No" />
                            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                              <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                  <div className="absolute inset-[-9.09%_-5.56%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.5">
                                      <path d={svgPaths.p39c10500} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                  <div className="absolute inset-[-11.11%_-10%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 5.5">
                                      <path d={svgPaths.p25ddee18} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="relative shrink-0 w-[205px]" data-name="Component 41">
                        <div className="flex flex-row items-center size-full">
                          <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                            <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                              <p className="font-['Inter:Semi_Bold','Noto_Sans:SemiBold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#6b7280] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">{`Credit Note Date `}</p>
                            </div>
                            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                              <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                  <div className="absolute inset-[-9.09%_-5.56%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.5">
                                      <path d={svgPaths.p39c10500} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                  <div className="absolute inset-[-11.11%_-10%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 5.5">
                                      <path d={svgPaths.p25ddee18} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="relative shrink-0 w-[205px]" data-name="Component 42">
                        <div className="flex flex-row items-center size-full">
                          <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                            <NavPanelForCreditNoteInlineText text="Original Invoice Ref" />
                            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                              <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                  <div className="absolute inset-[-9.09%_-5.56%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.5">
                                      <path d={svgPaths.p39c10500} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                  <div className="absolute inset-[-11.11%_-10%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 5.5">
                                      <path d={svgPaths.p25ddee18} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="relative shrink-0 w-[205px]" data-name="Component 43">
                        <div className="flex flex-row items-center size-full">
                          <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                            <NavPanelForCreditNoteInlineText text="Original Invoice Date" />
                            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                              <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                  <div className="absolute inset-[-9.09%_-5.56%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.5">
                                      <path d={svgPaths.p39c10500} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                  <div className="absolute inset-[-11.11%_-10%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 5.5">
                                      <path d={svgPaths.p25ddee18} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="relative shrink-0 w-[205px]" data-name="Component 44">
                        <div className="flex flex-row items-center size-full">
                          <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                            <NavPanelForCreditNoteInlineText text="Place of Supply" />
                            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                              <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                  <div className="absolute inset-[-9.09%_-5.56%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.5">
                                      <path d={svgPaths.p39c10500} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                  <div className="absolute inset-[-11.11%_-10%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 5.5">
                                      <path d={svgPaths.p25ddee18} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {isCnDetails && (
                  <div className="relative shrink-0 w-full">
                    <div className="content-stretch flex flex-col gap-[2px] items-start pl-[24px] pr-[16px] relative w-full">
                      <div className="relative shrink-0 w-[205px]" data-name="Component 40">
                        <div className="flex flex-row items-center size-full">
                          <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                            <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                              <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.065px] whitespace-nowrap">Credit Note No</p>
                            </div>
                            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                              <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                  <div className="absolute inset-[-4.55%_-2.78%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                      <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                  <div className="absolute inset-[-5.56%_-5%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                      <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="relative shrink-0 w-[205px]" data-name="Component 41">
                        <div className="flex flex-row items-center size-full">
                          <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                            <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                              <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.065px] whitespace-nowrap">{`Credit Note Date `}</p>
                            </div>
                            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                              <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                  <div className="absolute inset-[-4.55%_-2.78%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                      <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                  <div className="absolute inset-[-5.56%_-5%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                      <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="relative shrink-0 w-[205px]" data-name="Component 42">
                        <div className="flex flex-row items-center size-full">
                          <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                            <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                              <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.065px] whitespace-nowrap">Original Invoice Ref</p>
                            </div>
                            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                              <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                  <div className="absolute inset-[-4.55%_-2.78%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                      <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                  <div className="absolute inset-[-5.56%_-5%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                      <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="relative shrink-0 w-[205px]" data-name="Component 43">
                        <div className="flex flex-row items-center size-full">
                          <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                            <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                              <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.065px] whitespace-nowrap">Original Invoice Date</p>
                            </div>
                            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                              <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                  <div className="absolute inset-[-4.55%_-2.78%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                      <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                  <div className="absolute inset-[-5.56%_-5%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                      <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="relative shrink-0 w-[205px]" data-name="Component 44">
                        <div className="flex flex-row items-center size-full">
                          <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                            <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                              <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.065px] whitespace-nowrap">Place of Supply</p>
                            </div>
                            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                              <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                  <div className="absolute inset-[-4.55%_-2.78%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                      <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                  <div className="absolute inset-[-5.56%_-5%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                      <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              {isCollapaseOrCnDetailsOrRecipientDetailsOrItems && (
                <>
                  <div className="relative shrink-0 w-full">
                    <div className="content-stretch flex flex-col items-start px-[12px] relative w-full">
                      <div className={`content-stretch flex flex-col gap-[6px] items-start relative rounded-[8px] shrink-0 w-full ${["CN Details", "Items"].includes(property1) ? "" : "bg-[#f3f4f6]"}`}>
                        {["Collapase", "Recipient Details"].includes(property1) && <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />}
                        <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="_nav-active-link">
                          <div className="relative shrink-0 w-full" data-name="Content">
                            <div className="flex flex-row items-center size-full">
                              <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                                <div className="flex items-center justify-center relative shrink-0">
                                  <div className={`flex-none rotate-180 ${isRecipientDetails ? "-scale-y-100" : ""}`}>
                                    <div className="content-stretch flex items-center justify-center overflow-clip relative size-[20px]" data-name="Icon">
                                      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                                        <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                                          <div className="absolute inset-[-8.33%_-4.17%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
                                              <path d="M12.5 6.5L6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                                  <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                                    {isCollapaseOrCnDetailsOrRecipientDetails && (
                                      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="building-2">
                                        <div className="absolute bottom-[8.33%] left-1/4 right-1/4 top-[8.33%]" data-name="Vector">
                                          <div className="absolute inset-[-2.5%_-4.17%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 21">
                                              <path d={svgPaths.p18c7d980} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                        <div className="absolute bottom-[8.33%] left-[8.33%] right-3/4 top-1/2" data-name="Vector">
                                          <div className="absolute inset-[-5%_-12.5%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 11">
                                              <path d={svgPaths.p35cd2280} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                        <div className="absolute bottom-[8.33%] left-3/4 right-[8.33%] top-[37.5%]" data-name="Vector">
                                          <div className="absolute inset-[-3.85%_-12.5%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 14">
                                              <path d={svgPaths.p3e980700} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                        <div className="absolute bottom-3/4 left-[41.67%] right-[41.67%] top-1/4" data-name="Vector">
                                          <div className="absolute inset-[-0.5px_-12.5%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 1">
                                              <path d="M0.5 0.5H4.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                        <div className="absolute inset-[41.67%_41.67%_58.33%_41.67%]" data-name="Vector">
                                          <div className="absolute inset-[-0.5px_-12.5%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 1">
                                              <path d="M0.5 0.5H4.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                        <div className="absolute inset-[58.33%_41.67%_41.67%_41.67%]" data-name="Vector">
                                          <div className="absolute inset-[-0.5px_-12.5%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 1">
                                              <path d="M0.5 0.5H4.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                        <div className="absolute bottom-1/4 left-[41.67%] right-[41.67%] top-3/4" data-name="Vector">
                                          <div className="absolute inset-[-0.5px_-12.5%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 1">
                                              <path d="M0.5 0.5H4.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    )}
                                    {isItems && (
                                      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="hash">
                                        <div className="absolute inset-[37.5%_16.67%_62.5%_16.67%]" data-name="Vector">
                                          <div className="absolute inset-[-0.5px_-3.13%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 1">
                                              <path d="M0.5 0.5H16.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                        <div className="absolute inset-[62.5%_16.67%_37.5%_16.67%]" data-name="Vector">
                                          <div className="absolute inset-[-0.5px_-3.13%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 1">
                                              <path d="M0.5 0.5H16.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                        <div className="absolute inset-[12.5%_58.33%_12.5%_33.33%]" data-name="Vector">
                                          <div className="absolute inset-[-2.78%_-25%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.00009 19.0001">
                                              <path d={svgPaths.p1837fa98} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                        <div className="absolute inset-[12.5%_33.33%_12.5%_58.33%]" data-name="Vector">
                                          <div className="absolute inset-[-2.78%_-25%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.00009 19.0001">
                                              <path d={svgPaths.p1837fa98} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                  <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#1f2937] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">Recipient (TO)</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        {isRecipientDetails && (
                          <div className="relative shrink-0 w-full">
                            <div className="content-stretch flex flex-col gap-[2px] items-start pl-[24px] pr-[16px] relative w-full">
                              <div className="relative shrink-0 w-full" data-name="Component 42">
                                <div className="flex flex-row items-center size-full">
                                  <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                                    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                                      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.065px] whitespace-nowrap">Customer Name</p>
                                    </div>
                                    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                                      <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                        <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                          <div className="absolute inset-[-4.55%_-2.78%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                              <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                        <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                          <div className="absolute inset-[-5.56%_-5%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                              <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="relative shrink-0 w-full" data-name="Component 43">
                                <div className="flex flex-row items-center size-full">
                                  <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                                    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                                      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.065px] whitespace-nowrap">Customer Type</p>
                                    </div>
                                    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                                      <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                        <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                          <div className="absolute inset-[-4.55%_-2.78%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                              <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                        <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                          <div className="absolute inset-[-5.56%_-5%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                              <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="relative shrink-0 w-full" data-name="Component 40">
                                <div className="flex flex-row items-center size-full">
                                  <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                                    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                                      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.065px] whitespace-nowrap">GSTIN</p>
                                    </div>
                                    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                                      <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                        <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                          <div className="absolute inset-[-4.55%_-2.78%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                              <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                        <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                          <div className="absolute inset-[-5.56%_-5%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                              <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="relative shrink-0 w-full" data-name="Component 40">
                                <div className="flex flex-row items-center size-full">
                                  <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                                    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                                      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.065px] whitespace-nowrap">Contact Number</p>
                                    </div>
                                    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                                      <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                        <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                          <div className="absolute inset-[-4.55%_-2.78%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                              <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                        <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                          <div className="absolute inset-[-5.56%_-5%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                              <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="relative shrink-0 w-full" data-name="Component 44">
                                <div className="flex flex-row items-center size-full">
                                  <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                                    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                                      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.065px] whitespace-nowrap">Email</p>
                                    </div>
                                    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                                      <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                        <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                          <div className="absolute inset-[-4.55%_-2.78%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                              <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                        <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                          <div className="absolute inset-[-5.56%_-5%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                              <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="relative shrink-0 w-full" data-name="Component 40">
                                <div className="flex flex-row items-center size-full">
                                  <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                                    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                                      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.065px] whitespace-nowrap">Billing Address</p>
                                    </div>
                                    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                                      <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                        <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                          <div className="absolute inset-[-4.55%_-2.78%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                              <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                        <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                          <div className="absolute inset-[-5.56%_-5%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                              <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="relative shrink-0 w-full" data-name="Component 40">
                                <div className="flex flex-row items-center size-full">
                                  <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                                    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                                      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.065px] whitespace-nowrap">Delivery Address</p>
                                    </div>
                                    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                                      <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                        <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                          <div className="absolute inset-[-4.55%_-2.78%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                              <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                        <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                          <div className="absolute inset-[-5.56%_-5%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                              <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="relative shrink-0 w-full">
                    <div className="content-stretch flex flex-col items-start px-[12px] relative w-full">
                      <div className={`content-stretch flex flex-col gap-[6px] items-start relative rounded-[8px] shrink-0 w-full ${isItems ? "bg-[#f3f4f6]" : ""}`}>
                        {isCollapaseOrCnDetailsOrRecipientDetails && (
                          <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="_nav-active-link">
                            <div className="relative shrink-0 w-full" data-name="Content">
                              <div className="flex flex-row items-center size-full">
                                <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                                  <div className="flex items-center justify-center relative shrink-0">
                                    <div className="flex-none rotate-180">
                                      <div className="content-stretch flex items-center justify-center overflow-clip relative size-[20px]" data-name="Icon">
                                        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                                          <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                                            <div className="absolute inset-[-8.33%_-4.17%]">
                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
                                                <path d="M12.5 6.5L6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                              </svg>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                                    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                                      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="file-text">
                                        <div className="absolute inset-[8.33%_16.67%]" data-name="Vector">
                                          <div className="absolute inset-[-2.5%_-3.13%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 21">
                                              <path d={svgPaths.pe0f4d80} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                        <div className="absolute inset-[8.33%_16.67%_66.67%_58.33%]" data-name="Vector">
                                          <div className="absolute inset-[-8.33%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 7">
                                              <path d="M0.5 0.5V6.5H6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                        <div className="absolute inset-[54.17%_33.33%_45.83%_33.33%]" data-name="Vector">
                                          <div className="absolute inset-[-0.5px_-6.25%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 1">
                                              <path d="M8.5 0.5H0.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                        <div className="absolute inset-[70.83%_33.33%_29.17%_33.33%]" data-name="Vector">
                                          <div className="absolute inset-[-0.5px_-6.25%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 1">
                                              <path d="M8.5 0.5H0.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                        <div className="absolute inset-[37.5%_58.33%_62.5%_33.33%]" data-name="Vector">
                                          <div className="absolute inset-[-0.5px_-25%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 1">
                                              <path d="M2.5 0.5H0.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#1f2937] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">Items Table</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                        {isItems && (
                          <>
                            <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
                            <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="_nav-active-link">
                              <div className="relative shrink-0 w-full" data-name="Content">
                                <div className="flex flex-row items-center size-full">
                                  <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                                    <div className="flex items-center justify-center relative shrink-0">
                                      <div className="-scale-y-100 flex-none rotate-180">
                                        <div className="content-stretch flex items-center justify-center overflow-clip relative size-[20px]" data-name="Icon">
                                          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                                            <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                                              <div className="absolute inset-[-8.33%_-4.17%]">
                                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
                                                  <path d="M12.5 6.5L6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                                      <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                                        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="file-text">
                                          <div className="absolute inset-[8.33%_16.67%]" data-name="Vector">
                                            <div className="absolute inset-[-2.5%_-3.13%]">
                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 21">
                                                <path d={svgPaths.pe0f4d80} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                              </svg>
                                            </div>
                                          </div>
                                          <div className="absolute inset-[8.33%_16.67%_66.67%_58.33%]" data-name="Vector">
                                            <div className="absolute inset-[-8.33%]">
                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 7">
                                                <path d="M0.5 0.5V6.5H6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                              </svg>
                                            </div>
                                          </div>
                                          <div className="absolute inset-[54.17%_33.33%_45.83%_33.33%]" data-name="Vector">
                                            <div className="absolute inset-[-0.5px_-6.25%]">
                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 1">
                                                <path d="M8.5 0.5H0.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                              </svg>
                                            </div>
                                          </div>
                                          <div className="absolute inset-[70.83%_33.33%_29.17%_33.33%]" data-name="Vector">
                                            <div className="absolute inset-[-0.5px_-6.25%]">
                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 1">
                                                <path d="M8.5 0.5H0.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                              </svg>
                                            </div>
                                          </div>
                                          <div className="absolute inset-[37.5%_58.33%_62.5%_33.33%]" data-name="Vector">
                                            <div className="absolute inset-[-0.5px_-25%]">
                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 1">
                                                <path d="M2.5 0.5H0.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                              </svg>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#1f2937] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">Items Table</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="relative shrink-0 w-full">
                              <div className="content-stretch flex flex-col gap-[2px] items-start pl-[24px] pr-[16px] relative w-full">
                                <div className="relative shrink-0 w-full" data-name="Component 40">
                                  <div className="flex flex-row items-center size-full">
                                    <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                                      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                                        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.065px] whitespace-nowrap">Item 1</p>
                                      </div>
                                      <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                                        <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                          <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                            <div className="absolute inset-[-4.55%_-2.78%]">
                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                                <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                              </svg>
                                            </div>
                                          </div>
                                          <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                            <div className="absolute inset-[-5.56%_-5%]">
                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                                <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                              </svg>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="relative shrink-0 w-full" data-name="Component 40">
                                  <div className="flex flex-row items-center size-full">
                                    <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                                      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                                        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.065px] whitespace-nowrap">item 2</p>
                                      </div>
                                      <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                                        <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                          <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                            <div className="absolute inset-[-4.55%_-2.78%]">
                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 12">
                                                <path d={svgPaths.p20fa3000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                              </svg>
                                            </div>
                                          </div>
                                          <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                            <div className="absolute inset-[-5.56%_-5%]">
                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 10">
                                                <path d={svgPaths.p1ea8f500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                              </svg>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="relative shrink-0 w-full">
                    <div className="content-stretch flex flex-col items-start px-[12px] relative w-full">
                      <div className="content-stretch flex flex-col gap-[6px] items-start relative rounded-[8px] shrink-0 w-full">
                        <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="_nav-active-link">
                          <div className="relative shrink-0 w-full" data-name="Content">
                            <div className="flex flex-row items-center size-full">
                              <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                                <div className="flex items-center justify-center relative shrink-0">
                                  <div className="flex-none rotate-180">
                                    <div className="content-stretch flex items-center justify-center overflow-clip relative size-[20px]" data-name="Icon">
                                      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                                        <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                                          <div className="absolute inset-[-8.33%_-4.17%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
                                              <path d="M12.5 6.5L6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                                  <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                                    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="stamp">
                                      <NavPanelForCreditNoteVector />
                                      <div className="absolute bottom-1/4 left-[16.67%] right-[16.67%] top-[54.17%]" data-name="Vector">
                                        <div className="absolute inset-[-10%_-3.13%]">
                                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 6">
                                            <path d={svgPaths.p32110000} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                          </svg>
                                        </div>
                                      </div>
                                      <div className="absolute inset-[8.33%_37.5%_45.83%_37.5%]" data-name="Vector">
                                        <div className="absolute inset-[-4.55%_-8.33%]">
                                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 12">
                                            <path d={svgPaths.p1c686d80} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                          </svg>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#1f2937] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">{`Closing & Signature`}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
              {isDefault && (
                <>
                  <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="_nav-active-link">
                    <div className="relative shrink-0 w-full" data-name="Content">
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                          <div className="flex items-center justify-center relative shrink-0">
                            <div className="-scale-y-100 flex-none rotate-180">
                              <div className="content-stretch flex items-center justify-center overflow-clip relative size-[20px]" data-name="Icon">
                                <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                                  <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                                    <div className="absolute inset-[-12.5%_-6.25%]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 5">
                                        <path d="M8.5 4.5L4.5 0.5L0.5 4.5" id="Vector" stroke="var(--stroke-0, #1F2937)" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                              <div className="overflow-clip relative shrink-0 size-[16px]" data-name="building-2">
                                <div className="absolute bottom-[8.33%] left-1/4 right-1/4 top-[8.33%]" data-name="Vector">
                                  <div className="absolute inset-[-3.75%_-6.25%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 14.3333">
                                      <path d={svgPaths.p90f0} id="Vector" stroke="var(--stroke-0, #1F2937)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute bottom-[8.33%] left-[8.33%] right-3/4 top-1/2" data-name="Vector">
                                  <div className="absolute inset-[-7.5%_-18.75%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.66667 7.66667">
                                      <path d={svgPaths.p37c9db80} id="Vector" stroke="var(--stroke-0, #1F2937)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute bottom-[8.33%] left-3/4 right-[8.33%] top-[37.5%]" data-name="Vector">
                                  <div className="absolute inset-[-5.77%_-18.75%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.66667 9.66667">
                                      <path d={svgPaths.p8503a00} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute bottom-3/4 left-[41.67%] right-[41.67%] top-1/4" data-name="Vector">
                                  <div className="absolute inset-[-0.5px_-18.75%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.66667 1">
                                      <path d="M0.5 0.5H3.16667" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute inset-[41.67%_41.67%_58.33%_41.67%]" data-name="Vector">
                                  <div className="absolute inset-[-0.5px_-18.75%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.66667 1">
                                      <path d="M0.5 0.5H3.16667" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute inset-[58.33%_41.67%_41.67%_41.67%]" data-name="Vector">
                                  <div className="absolute inset-[-0.5px_-18.75%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.66667 1">
                                      <path d="M0.5 0.5H3.16667" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute bottom-1/4 left-[41.67%] right-[41.67%] top-3/4" data-name="Vector">
                                  <div className="absolute inset-[-0.5px_-18.75%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.66667 1">
                                      <path d="M0.5 0.5H3.16667" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#1f2937] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">Recipient (TO)</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full">
                    <div className="relative shrink-0 w-full">
                      <div className="content-stretch flex flex-col gap-[2px] items-start pl-[24px] pr-[16px] relative w-full">
                        <div className="bg-[#f3f4f6] relative rounded-[8px] shrink-0 w-[205px]" data-name="Component 42">
                          <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
                          <div className="flex flex-col justify-center size-full">
                            <div className="content-stretch flex flex-col items-start justify-center px-[16px] relative w-full">
                              <div className="content-stretch flex gap-[8px] items-center py-[8px] relative shrink-0 w-full" data-name="Content">
                                <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                                  <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#1f2937] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">Customer Name</p>
                                </div>
                                <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                                  <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                    <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                      <div className="absolute inset-[-9.09%_-5.56%]">
                                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.5">
                                          <path d={svgPaths.p39c10500} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                      </div>
                                    </div>
                                    <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                      <div className="absolute inset-[-11.11%_-10%]">
                                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 5.5">
                                          <path d={svgPaths.p25ddee18} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="relative shrink-0 w-[205px]" data-name="Component 43">
                          <div className="flex flex-row items-center size-full">
                            <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                              <NavPanelForCreditNoteInlineText text="Customer Type" />
                              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                                <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                  <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                    <div className="absolute inset-[-9.09%_-5.56%]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.5">
                                        <path d={svgPaths.p39c10500} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                  <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                    <div className="absolute inset-[-11.11%_-10%]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 5.5">
                                        <path d={svgPaths.p25ddee18} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="relative shrink-0 w-[205px]" data-name="Component 40">
                          <div className="flex flex-row items-center size-full">
                            <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                              <NavPanelForCreditNoteInlineText text="GSTIN" />
                              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                                <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                  <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                    <div className="absolute inset-[-9.09%_-5.56%]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.5">
                                        <path d={svgPaths.p39c10500} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                  <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                    <div className="absolute inset-[-11.11%_-10%]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 5.5">
                                        <path d={svgPaths.p25ddee18} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="relative shrink-0 w-[205px]" data-name="Component 40">
                          <div className="flex flex-row items-center size-full">
                            <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                              <NavPanelForCreditNoteInlineText text="Contact Number" />
                              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                                <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                  <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                    <div className="absolute inset-[-9.09%_-5.56%]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.5">
                                        <path d={svgPaths.p39c10500} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                  <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                    <div className="absolute inset-[-11.11%_-10%]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 5.5">
                                        <path d={svgPaths.p25ddee18} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="relative shrink-0 w-[205px]" data-name="Component 44">
                          <div className="flex flex-row items-center size-full">
                            <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                              <NavPanelForCreditNoteInlineText text="Email" />
                              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                                <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                  <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                    <div className="absolute inset-[-9.09%_-5.56%]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.5">
                                        <path d={svgPaths.p39c10500} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                  <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                    <div className="absolute inset-[-11.11%_-10%]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 5.5">
                                        <path d={svgPaths.p25ddee18} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="relative shrink-0 w-[205px]" data-name="Component 40">
                          <div className="flex flex-row items-center size-full">
                            <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                              <NavPanelForCreditNoteInlineText text="Billing Address" />
                              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                                <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                  <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                    <div className="absolute inset-[-9.09%_-5.56%]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.5">
                                        <path d={svgPaths.p39c10500} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                  <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                    <div className="absolute inset-[-11.11%_-10%]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 5.5">
                                        <path d={svgPaths.p25ddee18} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="relative shrink-0 w-[205px]" data-name="Component 40">
                          <div className="flex flex-row items-center size-full">
                            <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                              <NavPanelForCreditNoteInlineText text="Delivery Address" />
                              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                                <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                  <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                    <div className="absolute inset-[-9.09%_-5.56%]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.5">
                                        <path d={svgPaths.p39c10500} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                  <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                    <div className="absolute inset-[-11.11%_-10%]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 5.5">
                                        <path d={svgPaths.p25ddee18} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="_nav-active-link">
                    <div className="relative shrink-0 w-full" data-name="Content">
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                          <div className="flex items-center justify-center relative shrink-0">
                            <div className="-scale-y-100 flex-none rotate-180">
                              <div className="content-stretch flex items-center justify-center overflow-clip relative size-[20px]" data-name="Icon">
                                <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                                  <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                                    <div className="absolute inset-[-12.5%_-6.25%]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 5">
                                        <path d="M8.5 4.5L4.5 0.5L0.5 4.5" id="Vector" stroke="var(--stroke-0, #1F2937)" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                              <div className="overflow-clip relative shrink-0 size-[16px]" data-name="file-text">
                                <div className="absolute inset-[8.33%_16.67%]" data-name="Vector">
                                  <div className="absolute inset-[-3.75%_-4.69%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 14.3333">
                                      <path d={svgPaths.p351e3970} id="Vector" stroke="var(--stroke-0, #1F2937)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute inset-[8.33%_16.67%_66.67%_58.33%]" data-name="Vector">
                                  <div className="absolute inset-[-12.5%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 5">
                                      <path d="M0.5 0.5V4.5H4.5" id="Vector" stroke="var(--stroke-0, #1F2937)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute inset-[54.17%_33.33%_45.83%_33.33%]" data-name="Vector">
                                  <div className="absolute inset-[-0.5px_-9.37%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.33333 1">
                                      <path d="M5.83333 0.5H0.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute inset-[70.83%_33.33%_29.17%_33.33%]" data-name="Vector">
                                  <div className="absolute inset-[-0.5px_-9.37%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.33333 1">
                                      <path d="M5.83333 0.5H0.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute inset-[37.5%_58.33%_62.5%_33.33%]" data-name="Vector">
                                  <div className="absolute inset-[-0.5px_-37.5%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.33333 1">
                                      <path d="M1.83333 0.5H0.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#1f2937] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">Items Table</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full">
                    <div className="relative shrink-0 w-full">
                      <div className="content-stretch flex flex-col gap-[2px] items-start pl-[24px] pr-[16px] relative w-full">
                        <div className="relative shrink-0 w-[205px]" data-name="Component 40">
                          <div className="flex flex-row items-center size-full">
                            <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                              <NavPanelForCreditNoteInlineText text="Item 1" />
                              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                                <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                  <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                    <div className="absolute inset-[-9.09%_-5.56%]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.5">
                                        <path d={svgPaths.p39c10500} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                  <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                    <div className="absolute inset-[-11.11%_-10%]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 5.5">
                                        <path d={svgPaths.p25ddee18} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="relative shrink-0 w-[205px]" data-name="Component 40">
                          <div className="flex flex-row items-center size-full">
                            <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                              <NavPanelForCreditNoteInlineText text="Item 2" />
                              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                                <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                  <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                    <div className="absolute inset-[-9.09%_-5.56%]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.5">
                                        <path d={svgPaths.p39c10500} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                  <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                    <div className="absolute inset-[-11.11%_-10%]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 5.5">
                                        <path d={svgPaths.p25ddee18} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="_nav-active-link">
                    <div className="relative shrink-0 w-full" data-name="Content">
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                          <div className="flex items-center justify-center relative shrink-0">
                            <div className="-scale-y-100 flex-none rotate-180">
                              <div className="content-stretch flex items-center justify-center overflow-clip relative size-[20px]" data-name="Icon">
                                <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                                  <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                                    <div className="absolute inset-[-12.5%_-6.25%]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 5">
                                        <path d="M8.5 4.5L4.5 0.5L0.5 4.5" id="Vector" stroke="var(--stroke-0, #1F2937)" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                              <div className="overflow-clip relative shrink-0 size-[16px]" data-name="file-text">
                                <div className="absolute inset-[8.33%_16.67%]" data-name="Vector">
                                  <div className="absolute inset-[-3.75%_-4.69%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 14.3333">
                                      <path d={svgPaths.p351e3970} id="Vector" stroke="var(--stroke-0, #1F2937)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute inset-[8.33%_16.67%_66.67%_58.33%]" data-name="Vector">
                                  <div className="absolute inset-[-12.5%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 5">
                                      <path d="M0.5 0.5V4.5H4.5" id="Vector" stroke="var(--stroke-0, #1F2937)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute inset-[54.17%_33.33%_45.83%_33.33%]" data-name="Vector">
                                  <div className="absolute inset-[-0.5px_-9.37%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.33333 1">
                                      <path d="M5.83333 0.5H0.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute inset-[70.83%_33.33%_29.17%_33.33%]" data-name="Vector">
                                  <div className="absolute inset-[-0.5px_-9.37%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.33333 1">
                                      <path d="M5.83333 0.5H0.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute inset-[37.5%_58.33%_62.5%_33.33%]" data-name="Vector">
                                  <div className="absolute inset-[-0.5px_-37.5%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.33333 1">
                                      <path d="M1.83333 0.5H0.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#1f2937] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">Settlement/ Adjustment</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full">
                    <div className="relative shrink-0 w-full">
                      <div className="content-stretch flex flex-col items-start pl-[24px] pr-[16px] relative w-full">
                        <div className="relative shrink-0 w-[205px]" data-name="Component 40">
                          <div className="flex flex-row items-center size-full">
                            <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                              <NavPanelForCreditNoteInlineText text="Declaration" />
                              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                                <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                  <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                    <div className="absolute inset-[-9.09%_-5.56%]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.5">
                                        <path d={svgPaths.p39c10500} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                  <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                    <div className="absolute inset-[-11.11%_-10%]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 5.5">
                                        <path d={svgPaths.p25ddee18} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0 w-full" data-name="_nav-active-link">
                    <div className="relative shrink-0 w-full" data-name="Content">
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex items-center justify-between px-[16px] py-[8px] relative w-full">
                          <div className="flex items-center justify-center relative shrink-0">
                            <div className="-scale-y-100 flex-none rotate-180">
                              <div className="content-stretch flex items-center justify-center overflow-clip relative size-[20px]" data-name="Icon">
                                <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                                  <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                                    <div className="absolute inset-[-12.5%_-6.25%]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 5">
                                        <path d="M8.5 4.5L4.5 0.5L0.5 4.5" id="Vector" stroke="var(--stroke-0, #1F2937)" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Inline">
                            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                              <div className="overflow-clip relative shrink-0 size-[16px]" data-name="stamp">
                                <div className="absolute inset-[91.67%_20.83%_8.33%_20.83%]" data-name="Vector">
                                  <div className="absolute inset-[-0.5px_-5.36%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.3333 1">
                                      <path d="M0.5 0.5H9.83333" id="Vector" stroke="var(--stroke-0, #1F2937)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute bottom-1/4 left-[16.67%] right-[16.67%] top-[54.17%]" data-name="Vector">
                                  <div className="absolute inset-[-15%_-4.69%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 4.33334">
                                      <path d={svgPaths.p2fea5a00} id="Vector" stroke="var(--stroke-0, #1F2937)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute inset-[8.33%_37.5%_45.83%_37.5%]" data-name="Vector">
                                  <div className="absolute inset-[-6.82%_-12.5%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 8.33333">
                                      <path d={svgPaths.p2466f380} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#1f2937] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">{`Closing & Signature`}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full">
                    <div className="relative shrink-0 w-full">
                      <div className="content-stretch flex flex-col items-start pl-[24px] pr-[16px] relative w-full">
                        <div className="relative shrink-0 w-[205px]" data-name="Component 40">
                          <div className="flex flex-row items-center size-full">
                            <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                              <NavPanelForCreditNoteInlineText text="Authorized Signature" />
                              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                                <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                  <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                    <div className="absolute inset-[-9.09%_-5.56%]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.5">
                                        <path d={svgPaths.p39c10500} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                  <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                    <div className="absolute inset-[-11.11%_-10%]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 5.5">
                                        <path d={svgPaths.p25ddee18} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full">
                    <div className="relative shrink-0 w-full">
                      <div className="content-stretch flex flex-col items-start pl-[24px] pr-[16px] relative w-full">
                        <div className="relative shrink-0 w-[205px]" data-name="Component 40">
                          <div className="flex flex-row items-center size-full">
                            <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative w-full">
                              <NavPanelForCreditNoteInlineText text="Recipient Signature" />
                              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Icon">
                                <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lock">
                                  <div className="absolute inset-[45.83%_12.5%_8.33%_12.5%]" data-name="Vector">
                                    <div className="absolute inset-[-9.09%_-5.56%]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6.5">
                                        <path d={svgPaths.p39c10500} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                  <div className="absolute inset-[8.33%_29.17%_54.17%_29.17%]" data-name="Vector">
                                    <div className="absolute inset-[-11.11%_-10%]">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 5.5">
                                        <path d={svgPaths.p25ddee18} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
type TitleToolBarProps = {
  className?: string;
  property1?: "Default" | "External User" | "-";
};

function TitleToolBar({ className, property1 = "Default" }: TitleToolBarProps) {
  const is = property1 === "-";
  const isDefault = property1 === "Default";
  const isDefaultOr = ["Default", "-"].includes(property1);
  const isExternalUser = property1 === "External User";
  const isExternalUserOr = ["External User", "-"].includes(property1);
  return (
    <div className={className || "relative w-[1440px]"}>
      <div className="content-stretch flex flex-col items-start relative w-full">
        <div className={`content-stretch flex flex-col items-start justify-center relative shrink-0 w-full ${isExternalUserOr ? "gap-[5px]" : ""}`} data-name="_on-text-WYSIWYG-toolbar">
          <div className={`bg-white relative shrink-0 w-full ${isExternalUserOr ? "" : "h-[64px]"}`} data-name="Toolbar">
            <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
            <div className="flex flex-row items-center size-full">
              <div className={`content-stretch flex items-center px-[16px] py-[12px] relative ${isExternalUserOr ? "gap-[8px] w-full" : "size-full"}`}>
                <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
                  <div className={`content-stretch flex flex-[1_0_0] h-full items-center min-h-px min-w-px relative ${is ? "" : isExternalUser ? "gap-[8px]" : "gap-[390px]"}`}>
                    <div className={`content-stretch flex items-center relative ${isExternalUser ? "flex-[1_0_0] min-h-px min-w-px" : "gap-[8px] shrink-0"}`}>
                      <div className={`content-stretch flex items-center relative shrink-0 ${isExternalUser ? "w-[221px]" : ""}`}>
                        {isDefaultOr && (
                          <div className="content-stretch flex items-center relative shrink-0 w-[221px]">
                            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#6b7280] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">Pages:</p>
                            <div className="relative rounded-[8px] shrink-0" data-name="_pagination">
                              <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
                                <div className="content-stretch flex items-start justify-center relative">
                                  <div className={`content-stretch flex gap-[8px] h-[38px] items-center px-[12px] relative shrink-0 ${is ? "rounded-[8px]" : "rounded-[999px]"}`} data-name="Link">
                                    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                                      <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                                        <div className={`absolute ${is ? "inset-[-8.33%_-4.17%]" : "inset-[-12.5%_-6.25%]"}`}>
                                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={is ? "0 0 13 7" : "0 0 9 5"}>
                                            <path d={is ? "M12.5 6.5L6.5 0.5L0.5 6.5" : "M8.5 4.5L4.5 0.5L0.5 4.5"} id="Vector" stroke={is ? "var(--stroke-0, black)" : "var(--stroke-0, #4B5563)"} strokeLinecap="round" strokeLinejoin="round" />
                                          </svg>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="content-stretch flex items-start justify-center relative shrink-0" data-name="Inline">
                                    <div className={`content-stretch flex items-center justify-center relative shrink-0 size-[38px] ${is ? "rounded-[8px]" : "bg-white rounded-[999px]"}`} data-name="Link">
                                      {isDefault && <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[999px]" />}
                                      <p className={`not-italic relative shrink-0 text-[#6b7280] text-center whitespace-nowrap ${is ? 'font-["Inter:Medium",sans-serif] font-medium leading-[24px] text-[16px] tracking-[0.08px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[20px] text-[14px] tracking-[0.07px]'}`}>1</p>
                                    </div>
                                    <div className={`content-stretch flex items-center justify-center relative shrink-0 size-[38px] ${is ? "rounded-[8px]" : "rounded-[999px]"}`} data-name="Link">
                                      <p className={`not-italic relative shrink-0 text-[#6b7280] text-center whitespace-nowrap ${is ? 'font-["Inter:Medium",sans-serif] font-medium leading-[24px] text-[16px] tracking-[0.08px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[20px] text-[14px] tracking-[0.07px]'}`}>{is ? "2" : "of"}</p>
                                    </div>
                                    <div className={`content-stretch flex items-center justify-center relative shrink-0 ${is ? "rounded-[8px] size-[38px]" : "h-[38px] rounded-[999px]"}`} data-name="Link">
                                      <p className={`not-italic relative shrink-0 text-[#6b7280] text-center whitespace-nowrap ${is ? 'font-["Inter:Medium",sans-serif] font-medium leading-[24px] text-[16px] tracking-[0.08px]' : 'font-["Inter:Semi_Bold",sans-serif] font-semibold leading-[20px] text-[14px] tracking-[0.07px]'}`}>3</p>
                                    </div>
                                    {is && (
                                      <>
                                        <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[38px]" data-name="Link">
                                          <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#6b7280] text-[12px] text-center tracking-[0.06px] whitespace-nowrap">•••</p>
                                        </div>
                                        <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[38px]" data-name="Link">
                                          <p className="font-['Inter:Medium',sans-serif] font-medium leading-[24px] not-italic relative shrink-0 text-[#6b7280] text-[16px] text-center tracking-[0.08px] whitespace-nowrap">10</p>
                                        </div>
                                      </>
                                    )}
                                  </div>
                                  <div className={`content-stretch flex gap-[8px] h-[38px] items-center px-[12px] relative shrink-0 ${is ? "rounded-[8px]" : "rounded-[999px]"}`} data-name="Link">
                                    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-down">
                                      <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                                        <div className={`absolute ${is ? "inset-[-8.33%_-4.17%]" : "inset-[-12.5%_-6.25%]"}`}>
                                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={is ? "0 0 13 7" : "0 0 9 5"}>
                                            <path d={is ? "M0.5 0.5L6.5 6.5L12.5 0.5" : "M0.5 0.5L4.5 4.5L8.5 0.5"} id="Vector" stroke={is ? "var(--stroke-0, black)" : "var(--stroke-0, #4B5563)"} strokeLinecap="round" strokeLinejoin="round" />
                                          </svg>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                        {isExternalUser && (
                          <>
                            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#6b7280] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">Pages:</p>
                            <div className="relative rounded-[8px] shrink-0" data-name="_pagination">
                              <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
                                <div className="content-stretch flex items-start justify-center relative">
                                  <div className="content-stretch flex gap-[8px] h-[38px] items-center px-[12px] relative rounded-[8px] shrink-0" data-name="Link">
                                    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-up">
                                      <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
                                        <div className="absolute inset-[-8.33%_-4.17%]">
                                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 7">
                                            <path d="M12.5 6.5L6.5 0.5L0.5 6.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                          </svg>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="content-stretch flex items-start justify-center relative shrink-0" data-name="Inline">
                                    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[38px]" data-name="Link">
                                      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[24px] not-italic relative shrink-0 text-[#6b7280] text-[16px] text-center tracking-[0.08px] whitespace-nowrap">1</p>
                                    </div>
                                    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[38px]" data-name="Link">
                                      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[24px] not-italic relative shrink-0 text-[#6b7280] text-[16px] text-center tracking-[0.08px] whitespace-nowrap">2</p>
                                    </div>
                                    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[38px]" data-name="Link">
                                      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[24px] not-italic relative shrink-0 text-[#6b7280] text-[16px] text-center tracking-[0.08px] whitespace-nowrap">3</p>
                                    </div>
                                    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[38px]" data-name="Link">
                                      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#6b7280] text-[12px] text-center tracking-[0.06px] whitespace-nowrap">•••</p>
                                    </div>
                                    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[38px]" data-name="Link">
                                      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[24px] not-italic relative shrink-0 text-[#6b7280] text-[16px] text-center tracking-[0.08px] whitespace-nowrap">10</p>
                                    </div>
                                  </div>
                                  <div className="content-stretch flex gap-[8px] h-[38px] items-center px-[12px] relative rounded-[8px] shrink-0" data-name="Link">
                                    <ChevronDown />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                      {isDefaultOr && (
                        <>
                          <div className="bg-white relative rounded-[8px] shrink-0 w-[341px]" data-name="Input">
                            <div className="content-stretch flex items-center justify-between overflow-clip relative rounded-[inherit] w-full">
                              <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[10px] relative shrink-0" data-name="Leading">
                                <div className="overflow-clip relative shrink-0 size-[14px]" data-name="search">
                                  <div className="absolute inset-[12.5%_20.83%_20.83%_12.5%]" data-name="Vector">
                                    <div className={`absolute ${is ? "inset-[-3.13%]" : "inset-[-5.36%]"}`}>
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={is ? "0 0 17 17" : "0 0 10.3333 10.3333"}>
                                        <path d={is ? svgPaths.p178f7d00 : svgPaths.p30939700} id="Vector" stroke={is ? "var(--stroke-0, black)" : "var(--stroke-0, #6B7280)"} strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                  <div className="absolute inset-[69.58%_12.5%_12.5%_69.58%]" data-name="Vector">
                                    <div className={`absolute ${is ? "inset-[-11.63%]" : "inset-[-19.93%]"}`}>
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={is ? "0 0 5.3 5.3" : "0 0 3.50833 3.50833"}>
                                        <path d={is ? "M4.8 4.8L0.5 0.5" : "M3.00833 3.00833L0.5 0.5"} id="Vector" stroke={is ? "var(--stroke-0, black)" : "var(--stroke-0, #6B7280)"} strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <ContentText text="Search in Document" />
                            </div>
                            <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
                          </div>
                          <div className="content-stretch flex gap-[5px] items-center relative shrink-0">
                            <div className="relative shrink-0" data-name="Button">
                              <div className="content-stretch flex items-start relative">
                                <div className="relative rounded-[8px] shrink-0" data-name="_button-small">
                                  <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                                    <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[10px] relative">
                                      {isDefault && (
                                        <div className="overflow-clip relative shrink-0 size-[14px]" data-name="zoom-out">
                                          <Vector1 />
                                          <div className="absolute inset-[69.37%_12.5%_12.5%_69.37%]" data-name="Vector">
                                            <div className="absolute inset-[-19.7%]">
                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.5375 3.5375">
                                                <path d="M3.0375 3.0375L0.5 0.5" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                              </svg>
                                            </div>
                                          </div>
                                          <div className="absolute inset-[45.83%_41.67%_54.17%_33.33%]" data-name="Vector">
                                            <div className="absolute inset-[-0.5px_-14.29%]">
                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.5 1">
                                                <path d="M0.5 0.5H4" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                              </svg>
                                            </div>
                                          </div>
                                        </div>
                                      )}
                                      {is && <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[15px] text-center tracking-[0.075px] whitespace-nowrap">Button-sm</p>}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="relative shrink-0" data-name="Input">
                              <div className="content-stretch flex flex-col items-start relative">
                                <div className={`relative shrink-0 ${is ? "w-[400px]" : ""}`} data-name="_input-small">
                                  <div className={`content-stretch flex flex-col gap-[8px] items-start relative ${is ? "w-full" : ""}`}>
                                    <div className="bg-white relative rounded-[999px] shrink-0 w-full" data-name="Input">
                                      <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] w-full">
                                        <div className={`content-stretch flex items-center relative ${is ? "flex-[1_0_0] min-h-px min-w-px" : "shrink-0"}`} data-name="Content">
                                          <div className={`relative ${is ? "flex-[1_0_0] min-h-px min-w-px" : "content-stretch flex items-start px-[12px] py-[10px] shrink-0"}`} data-name="Placeholder">
                                            {isDefault && <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#6b7280] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">100%</p>}
                                            {is && (
                                              <div className="content-stretch flex items-start px-[12px] py-[10px] relative w-full">
                                                <p className="flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium leading-[normal] min-h-px min-w-px not-italic relative text-[#6b7280] text-[15px] tracking-[0.075px]">Input-sm</p>
                                              </div>
                                            )}
                                          </div>
                                        </div>
                                      </div>
                                      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[999px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="relative shrink-0" data-name="Button">
                              <div className="content-stretch flex items-start relative">
                                <div className="relative rounded-[8px] shrink-0" data-name="_button-small">
                                  <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                                    <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[10px] relative">
                                      {isDefault && (
                                        <div className="overflow-clip relative shrink-0 size-[14px]" data-name="zoom-in">
                                          <Vector1 />
                                          <div className="absolute inset-[69.37%_12.5%_12.5%_69.37%]" data-name="Vector">
                                            <div className="absolute inset-[-19.7%]">
                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.5375 3.5375">
                                                <path d="M3.0375 3.0375L0.5 0.5" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                              </svg>
                                            </div>
                                          </div>
                                          <div className="absolute inset-[33.33%_54.17%_41.67%_45.83%]" data-name="Vector">
                                            <div className="absolute inset-[-14.29%_-0.5px]">
                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 4.5">
                                                <path d="M0.5 0.5V4" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                              </svg>
                                            </div>
                                          </div>
                                          <div className="absolute inset-[45.83%_41.67%_54.17%_33.33%]" data-name="Vector">
                                            <div className="absolute inset-[-0.5px_-14.29%]">
                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.5 1">
                                                <path d="M0.5 0.5H4" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                              </svg>
                                            </div>
                                          </div>
                                        </div>
                                      )}
                                      {is && <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[15px] text-center tracking-[0.075px] whitespace-nowrap">Button-sm</p>}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-row items-center self-stretch">
                            <div className="content-stretch flex gap-[8px] h-full items-center px-[4px] relative shrink-0">
                              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-l border-solid inset-0 pointer-events-none" />
                              <div className="flex items-center justify-center relative shrink-0">
                                <div className="-scale-y-100 flex-none rotate-180">
                                  <div className="relative rounded-[8px] size-[32px]" data-name="_WYSIWYG-toolbar-button">
                                    <div className="flex flex-row items-center justify-center size-full">
                                      <div className="content-stretch flex items-center justify-center relative size-full">
                                        {isDefault && (
                                          <div className="overflow-clip relative shrink-0 size-[18px]" data-name="redo">
                                            <div className="absolute inset-[29.17%_12.5%_45.83%_62.5%]" data-name="Vector">
                                              <div className="absolute inset-[-11.11%]">
                                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.5 5.5">
                                                  <path d="M5 0.5V5H0.5" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                              </div>
                                            </div>
                                            <div className="absolute inset-[33.33%_12.5%_29.17%_12.5%]" data-name="Vector">
                                              <div className="absolute inset-[-7.41%_-3.7%]">
                                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.5 7.75">
                                                  <path d={svgPaths.p6f7f760} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                              </div>
                                            </div>
                                          </div>
                                        )}
                                        {is && <Bold />}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="relative rounded-[8px] shrink-0 size-[32px]" data-name="_WYSIWYG-toolbar-button">
                                <div className="flex flex-row items-center justify-center size-full">
                                  <div className="content-stretch flex items-center justify-center relative size-full">
                                    {isDefault && (
                                      <div className="overflow-clip relative shrink-0 size-[18px]" data-name="redo">
                                        <div className="absolute inset-[29.17%_12.5%_45.83%_62.5%]" data-name="Vector">
                                          <div className="absolute inset-[-11.11%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.5 5.5">
                                              <path d="M5 0.5V5H0.5" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                        <div className="absolute inset-[33.33%_12.5%_29.17%_12.5%]" data-name="Vector">
                                          <div className="absolute inset-[-7.41%_-3.7%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.5 7.75">
                                              <path d={svgPaths.p6f7f760} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    )}
                                    {is && <Bold />}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                    {isDefault && (
                      <div className="absolute left-[1204px] top-[4px] w-[206px]">
                        <div className="content-stretch flex flex-col gap-[4px] items-start relative w-full">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Input">
                            <div className="relative shrink-0 w-full" data-name="Input">
                              <div className="content-stretch flex flex-col items-start relative w-full">
                                <div className="relative shrink-0 w-full" data-name="_input-small">
                                  <div className="content-stretch flex flex-col gap-[8px] items-start relative w-full">
                                    <div className="bg-white relative rounded-[8px] shrink-0 w-full" data-name="Input">
                                      <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] w-full">
                                        <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Content">
                                          <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Placeholder">
                                            <div className="content-stretch flex items-start p-[8px] relative w-full">
                                              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-h-px min-w-px not-italic relative text-[#6366f1] text-[13px] tracking-[0.065px]">A4 - Portrait</p>
                                            </div>
                                          </div>
                                        </div>
                                        <button className="content-stretch cursor-pointer flex gap-[8px] items-center p-[8px] relative shrink-0" data-name="Trailing">
                                          <div className="overflow-clip relative shrink-0 size-[14px]" data-name="chevrons-up-down">
                                            <div className="absolute inset-[62.5%_29.17%_16.67%_29.17%]" data-name="Vector">
                                              <div className="absolute inset-[-17.14%_-8.57%]">
                                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.83333 3.91667">
                                                  <path d={svgPaths.p12691a80} id="Vector" stroke="var(--stroke-0, #6366F1)" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                              </div>
                                            </div>
                                            <div className="absolute inset-[16.67%_29.17%_62.5%_29.17%]" data-name="Vector">
                                              <div className="absolute inset-[-17.14%_-8.57%]">
                                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.83333 3.91667">
                                                  <path d={svgPaths.pdd02780} id="Vector" stroke="var(--stroke-0, #6366F1)" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                              </div>
                                            </div>
                                          </div>
                                        </button>
                                      </div>
                                      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    {isExternalUser && (
                      <>
                        <InputText text="Search in Document" additionalClassNames="w-[341px]" />
                        <div className="content-stretch flex gap-[5px] items-center relative shrink-0">
                          <div className="relative shrink-0" data-name="Button">
                            <div className="content-stretch flex items-start relative">
                              <div className="relative rounded-[8px] shrink-0" data-name="_button-small">
                                <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                                  <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[10px] relative">
                                    <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[15px] text-center tracking-[0.075px] whitespace-nowrap">Button-sm</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="relative shrink-0" data-name="Input">
                            <div className="content-stretch flex flex-col items-start relative">
                              <div className="relative shrink-0 w-[400px]" data-name="_input-small">
                                <div className="content-stretch flex flex-col gap-[8px] items-start relative w-full">
                                  <div className="bg-white relative rounded-[999px] shrink-0 w-full" data-name="Input">
                                    <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] w-full">
                                      <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Content">
                                        <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Placeholder">
                                          <div className="content-stretch flex items-start px-[12px] py-[10px] relative w-full">
                                            <p className="flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium leading-[normal] min-h-px min-w-px not-italic relative text-[#6b7280] text-[15px] tracking-[0.075px]">Input-sm</p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[999px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="relative shrink-0" data-name="Button">
                            <div className="content-stretch flex items-start relative">
                              <div className="relative rounded-[8px] shrink-0" data-name="_button-small">
                                <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                                  <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[10px] relative">
                                    <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[15px] text-center tracking-[0.075px] whitespace-nowrap">Button-sm</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex gap-[8px] h-full items-center px-[4px] relative shrink-0">
                          <div aria-hidden="true" className="absolute border-[#e5e7eb] border-l border-solid inset-0 pointer-events-none" />
                          <div className="flex items-center justify-center relative shrink-0">
                            <div className="-scale-y-100 flex-none rotate-180">
                              <WysiwygToolbarButton />
                            </div>
                          </div>
                          <WysiwygToolbarButton additionalClassNames="shrink-0" />
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EditorView() {
  return (
    <div className="bg-[#979ea9] relative size-full" data-name="Editor view">
      <div className="absolute bg-white h-[1678px] left-0 overflow-clip top-[80px] w-[1440px]" data-name="App">
        <div className="-translate-x-1/2 absolute bg-[rgba(0,0,0,0.3)] h-[1678px] left-1/2 overflow-clip top-0 w-[1440px]" data-name="BG">
          <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#9ca3af] content-stretch flex flex-col h-[1678px] isolate items-start left-1/2 overflow-clip top-1/2 w-[1440px]" data-name="A4 - 6">
            <div className="content-stretch flex flex-col items-start relative shrink-0 z-[2]">
              <div className="bg-white relative shrink-0 w-[1440px]" data-name="Title Bar">
                <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
                <div className="flex flex-row items-center size-full">
                  <div className="content-stretch flex items-center p-[16px] relative w-full">
                    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[380px]">
                      <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0">
                        <div className="relative shrink-0 size-[16px]" data-name="Icon - Back">
                          <div className="absolute inset-[12.5%_12.5%_14.46%_12.5%]" data-name="Container">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 11.6862">
                              <path clipRule="evenodd" d={svgPaths.p1e65ce00} fill="var(--fill-0, #1F2937)" fillRule="evenodd" id="Container" />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex items-end relative shrink-0" data-name="Logo">
                        <div className="h-[25px] relative shrink-0 w-[24px]">
                          <div className="absolute contents left-0 top-[0.91px]" data-name="logo">
                            <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col items-center left-1/2 top-[calc(50%+0.41px)]">
                              <div className="relative shrink-0 size-[24px]">
                                <div className="absolute h-[21.689px] left-[0.78px] top-[1.18px] w-[22.031px]">
                                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.0313 21.6895">
                                    <g id="Group 21">
                                      <g id="Group 18">
                                        <g id="Group 17">
                                          <path d={svgPaths.pf73880} fill="var(--fill-0, #6366F1)" id="Union" />
                                        </g>
                                        <path d={svgPaths.p20905400} fill="var(--fill-0, #6366F1)" id="Subtract" />
                                      </g>
                                      <path d={svgPaths.p2d4c200} fill="var(--fill-0, #272727)" id="Ellipse 9" />
                                    </g>
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[12px] h-[28px] items-center relative shrink-0">
                        <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
                          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#1f2937] text-[14px] tracking-[0.07px] whitespace-nowrap">Credit Note</p>
                          <div className="relative shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] shrink-0" data-name="Badge">
                            <div className="content-stretch flex items-start relative">
                              <div className="bg-white relative rounded-[999px] shrink-0" data-name="_badge-and-tag">
                                <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[999px]" />
                                <div className="flex flex-row items-center size-full">
                                  <div className="content-stretch flex gap-px items-center p-[6px] relative">
                                    <div className="content-stretch flex gap-[7px] items-center px-[4px] relative shrink-0" data-name="Placeholder">
                                      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#1f2937] text-[12px] tracking-[0.06px] whitespace-nowrap">Draft</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
                          <div className="relative shrink-0 size-[16px]" data-name="CloudCheck">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                              <g clipPath="url(#clip0_2_67280)" id="CloudCheck">
                                <g id="Vector" />
                                <path d={svgPaths.p3390b780} id="Vector_2" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M7.5 8.5L9 10L12 7" id="Vector_3" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                              </g>
                              <defs>
                                <clipPath id="clip0_2_67280">
                                  <rect fill="white" height="16" width="16" />
                                </clipPath>
                              </defs>
                            </svg>
                          </div>
                          <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#6b7280] text-[12px] tracking-[0.06px] whitespace-nowrap">Saved 1 min ago</p>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-center justify-center min-h-px min-w-px relative">
                      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center justify-end min-h-px min-w-px relative">
                        <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
                          <div className="relative shrink-0" data-name="Button">
                            <div className="content-stretch flex items-start relative">
                              <div className="bg-white relative rounded-[8px] shrink-0" data-name="_button-small">
                                <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                                  <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[10px] relative">
                                    <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">Preview</p>
                                  </div>
                                </div>
                                <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-row items-center self-stretch">
                            <div className="bg-[#e5e7eb] h-full shrink-0 w-px" data-name="Divider" />
                          </div>
                          <div className="relative shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] shrink-0" data-name="Button">
                            <div className="content-stretch flex items-start relative">
                              <div className="bg-white relative rounded-[8px] shrink-0" data-name="_button-small">
                                <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                                  <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[10px] relative">
                                    <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[14px] text-center tracking-[0.07px] whitespace-nowrap">Cancel</p>
                                  </div>
                                </div>
                                <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
                              </div>
                            </div>
                          </div>
                          <div className="relative shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] shrink-0" data-name="Button">
                            <div className="content-stretch flex items-start relative">
                              <div className="bg-[#6366f1] relative rounded-[8px] shrink-0" data-name="_button-small">
                                <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                                  <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[10px] relative">
                                    <div className="overflow-clip relative shrink-0 size-[14px]" data-name="download">
                                      <div className="absolute inset-[62.5%_12.5%_12.5%_12.5%]" data-name="Vector">
                                        <div className="absolute inset-[-14.29%_-4.76%]">
                                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.5 4.5">
                                            <path d={svgPaths.p2bc1a1d0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
                                          </svg>
                                        </div>
                                      </div>
                                      <div className="absolute inset-[41.67%_29.17%_37.5%_29.17%]" data-name="Vector">
                                        <div className="absolute inset-[-17.14%_-8.57%]">
                                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.83333 3.91667">
                                            <path d={svgPaths.p12691a80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
                                          </svg>
                                        </div>
                                      </div>
                                      <div className="absolute bottom-[37.5%] left-1/2 right-1/2 top-[12.5%]" data-name="Vector">
                                        <div className="absolute inset-[-7.14%_-0.5px]">
                                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 8">
                                            <path d="M0.5 7.5V0.5" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
                                          </svg>
                                        </div>
                                      </div>
                                    </div>
                                    <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[14px] text-center text-white tracking-[0.07px] whitespace-nowrap">{`Save & Send`}</p>
                                  </div>
                                </div>
                                <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <TitleToolBar className="relative shrink-0 w-[1440px]" />
            </div>
            <div className="content-stretch flex items-start relative shrink-0 w-full z-[1]">
              <NavPanelForCreditNote className="h-[1248px] relative shrink-0 w-[273px]" />
              <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Main Content">
                <div className="flex flex-row items-center justify-center size-full">
                  <div className="content-stretch flex gap-[10px] items-center justify-center p-[16px] relative w-full">
                    <div className="bg-white relative rounded-[2.542px] shrink-0 w-[710px]" data-name="Credit Note">
                      <div className="overflow-clip rounded-[inherit] size-full">
                        <div className="content-stretch flex flex-col gap-[16px] items-start p-[30px] relative w-full">
                          <div className="content-stretch flex items-start justify-between pb-[16px] relative shrink-0 w-full" data-name="Header">
                            <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
                            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-h-px min-w-px relative">
                              <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
                                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#363637] text-[20px] text-center tracking-[0.1px] w-full">CREDIT NOTE</p>
                                <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full">
                                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5.2px] items-start min-h-px min-w-px relative">
                                    <p className="font-['Inter:Medium',sans-serif] font-medium leading-[15.865px] not-italic relative shrink-0 text-[12px] text-black tracking-[0.06px] whitespace-nowrap">Aiyug Beyondtax Pvt Ltd</p>
                                    <div className="content-stretch flex gap-[2.203px] items-center relative shrink-0">
                                      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[10px] text-black tracking-[0.05px] whitespace-nowrap">GSTIN 12ABCDE345E</p>
                                    </div>
                                    <div className="content-stretch flex gap-[2.203px] items-start relative shrink-0">
                                      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[13px] not-italic relative shrink-0 text-[#6b7280] text-[10px] tracking-[0.05px] whitespace-pre">
                                        {`Floor 8 Hi-Tech City, `}
                                        <br aria-hidden="true" />
                                        {`Hyderabad,  Telangana-India, 500036`}
                                      </p>
                                    </div>
                                    <div className="content-stretch flex font-['Inter:Medium',sans-serif] font-medium gap-[6px] items-start leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[0px] text-[10px] tracking-[0.05px] whitespace-pre">
                                      <p className="relative shrink-0">
                                        <span className="leading-[13px] text-black">Mobile</span>
                                        <span className="leading-[13px]">{`  +91 9876543210`}</span>
                                      </p>
                                      <p className="relative shrink-0">
                                        <span className="leading-[13px] text-black">Email</span>
                                        <span className="leading-[13px]">{`  +91 9876543210`}</span>
                                      </p>
                                    </div>
                                  </div>
                                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
                                    <div className="bg-[#f2f6fc] col-1 h-[85px] ml-0 mt-0 rounded-[50px] row-1 w-[80px]" />
                                    <div className="col-1 h-[47.122px] ml-[15.46px] mt-[18.71px] relative row-1 w-[49.24px]">
                                      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 49.2402 47.1224">
                                        <g id="Group 21">
                                          <g id="Group 18">
                                            <g id="Group 17">
                                              <path d={svgPaths.p3ea26170} fill="var(--fill-0, #6366F1)" id="Union" />
                                            </g>
                                            <path d={svgPaths.p2c438c00} fill="var(--fill-0, #6366F1)" id="Subtract" />
                                          </g>
                                          <path d={svgPaths.p19290f00} fill="var(--fill-0, #272727)" id="Ellipse 9" />
                                        </g>
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
                                <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
                                  <button className="cursor-pointer relative shrink-0 w-[204.66px]" data-name="Component 45">
                                    <div className="flex flex-col justify-center size-full">
                                      <div className="content-stretch flex flex-col items-start justify-center relative w-full">
                                        <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0 w-full">
                                          <div className="content-stretch flex gap-[4px] items-center px-[8px] relative shrink-0">
                                            <p className="font-['Inter:Medium','Noto_Sans:Medium',sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[13px] text-left tracking-[0.065px] whitespace-nowrap">
                                              <span className="leading-[normal]">{`Credit Note No `}</span>
                                              <span className="leading-[normal] text-[#ef4444]">*</span>
                                            </p>
                                          </div>
                                          <div className="bg-white relative rounded-[4px] shrink-0 w-full" data-name="Component 39">
                                            <div className="flex flex-row items-end justify-center size-full">
                                              <div className="content-stretch flex gap-[8px] items-end justify-center p-[4px] relative w-full">
                                                <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-h-px min-w-px relative">
                                                  <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Input">
                                                    <div className="content-stretch flex flex-col items-start relative w-full">
                                                      <div className="relative shrink-0 w-full" data-name="Input">
                                                        <div className="content-stretch flex flex-col items-start relative w-full">
                                                          <div className="relative shrink-0 w-full" data-name="_input-small">
                                                            <div className="content-stretch flex flex-col gap-[8px] items-start relative w-full">
                                                              <div className="bg-white relative shrink-0 w-full" data-name="Input">
                                                                <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] w-full">
                                                                  <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                                                    <div className="content-stretch flex items-start p-[6px] relative shrink-0" data-name="Placeholder">
                                                                      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[13px] text-left tracking-[0.065px] whitespace-nowrap">CN/2025-26</p>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                                <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
                                                              </div>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                  <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Input">
                                                    <div className="content-stretch flex flex-col items-start relative w-full">
                                                      <div className="relative shrink-0 w-full" data-name="Input">
                                                        <div className="content-stretch flex flex-col items-start relative w-full">
                                                          <div className="relative shrink-0 w-full" data-name="_input-small">
                                                            <div className="content-stretch flex flex-col gap-[8px] items-start relative w-full">
                                                              <div className="bg-white relative shrink-0 w-full" data-name="Input">
                                                                <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] w-full">
                                                                  <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                                                    <div className="content-stretch flex items-start p-[6px] relative shrink-0" data-name="Placeholder">
                                                                      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[13px] text-left tracking-[0.065px] whitespace-nowrap">00004</p>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                                <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
                                                              </div>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </button>
                                  <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-[204.67px]">
                                    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0 w-full">
                                      <div className="content-stretch flex gap-[4px] items-center px-[8px] relative shrink-0">
                                        <p className="font-['Inter:Medium','Noto_Sans:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[13px] text-black tracking-[0.065px] whitespace-nowrap">{`Credit Note Date `}</p>
                                      </div>
                                      <div className="relative shrink-0 w-full" data-name="Input">
                                        <div className="content-stretch flex flex-col items-start relative w-full">
                                          <div className="relative shrink-0 w-full" data-name="Input">
                                            <div className="content-stretch flex flex-col items-start relative w-full">
                                              <div className="relative shrink-0 w-full" data-name="_input-small">
                                                <div className="content-stretch flex flex-col gap-[8px] items-start relative w-full">
                                                  <div className="bg-white relative shrink-0 w-full" data-name="Input">
                                                    <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] w-full">
                                                      <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Content">
                                                        <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Placeholder">
                                                          <div className="content-stretch flex items-start p-[8px] relative w-full">
                                                            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-h-px min-w-px not-italic relative text-[#1f2937] text-[13px] tracking-[0.065px]">01-12-2025</p>
                                                          </div>
                                                        </div>
                                                      </div>
                                                      <div className="content-stretch flex gap-[8px] items-center p-[8px] relative shrink-0" data-name="Trailing">
                                                        <div className="overflow-clip relative shrink-0 size-[14px]" data-name="calendar-days">
                                                          <div className="absolute inset-[16.67%_12.5%_8.33%_12.5%]" data-name="Vector">
                                                            <div className="absolute inset-[-4.76%]">
                                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.5 11.5">
                                                                <path d={svgPaths.p3ba5ea00} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                                              </svg>
                                                            </div>
                                                          </div>
                                                          <div className="absolute bottom-3/4 left-[66.67%] right-[33.33%] top-[8.33%]" data-name="Vector">
                                                            <div className="absolute inset-[-21.43%_-0.5px]">
                                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 3.33333">
                                                                <path d="M0.5 0.5V2.83333" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                                              </svg>
                                                            </div>
                                                          </div>
                                                          <div className="absolute bottom-3/4 left-[33.33%] right-[66.67%] top-[8.33%]" data-name="Vector">
                                                            <div className="absolute inset-[-21.43%_-0.5px]">
                                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 3.33333">
                                                                <path d="M0.5 0.5V2.83333" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                                              </svg>
                                                            </div>
                                                          </div>
                                                          <div className="absolute inset-[41.67%_12.5%_58.33%_12.5%]" data-name="Vector">
                                                            <div className="absolute inset-[-0.5px_-4.76%]">
                                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.5 1">
                                                                <path d="M0.5 0.5H11" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                                              </svg>
                                                            </div>
                                                          </div>
                                                          <div className="absolute inset-[58.33%_66.62%_41.67%_33.33%]" data-name="Vector">
                                                            <div className="absolute inset-[-0.5px]">
                                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.00583 1">
                                                                <path d="M0.5 0.5H0.505833" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                                              </svg>
                                                            </div>
                                                          </div>
                                                          <div className="absolute bottom-[41.67%] left-1/2 right-[49.96%] top-[58.33%]" data-name="Vector">
                                                            <div className="absolute inset-[-0.5px]">
                                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.00583 1">
                                                                <path d="M0.5 0.5H0.505833" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                                              </svg>
                                                            </div>
                                                          </div>
                                                          <div className="absolute inset-[58.33%_33.29%_41.67%_66.67%]" data-name="Vector">
                                                            <div className="absolute inset-[-0.5px]">
                                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.00583 1">
                                                                <path d="M0.5 0.5H0.505833" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                                              </svg>
                                                            </div>
                                                          </div>
                                                          <div className="absolute bottom-1/4 left-[33.33%] right-[66.62%] top-3/4" data-name="Vector">
                                                            <div className="absolute inset-[-0.5px]">
                                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.00583 1">
                                                                <path d="M0.5 0.5H0.505833" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                                              </svg>
                                                            </div>
                                                          </div>
                                                          <div className="absolute bottom-1/4 left-1/2 right-[49.96%] top-3/4" data-name="Vector">
                                                            <div className="absolute inset-[-0.5px]">
                                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.00583 1">
                                                                <path d="M0.5 0.5H0.505833" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                                              </svg>
                                                            </div>
                                                          </div>
                                                          <div className="absolute bottom-1/4 left-[66.67%] right-[33.29%] top-3/4" data-name="Vector">
                                                            <div className="absolute inset-[-0.5px]">
                                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.00583 1">
                                                                <path d="M0.5 0.5H0.505833" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                                              </svg>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                    <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-[208.67px]">
                                    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0 w-full">
                                      <div className="content-stretch flex gap-[4px] items-center px-[8px] relative shrink-0">
                                        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[13px] text-black tracking-[0.065px] whitespace-nowrap">Original Invoice Ref. No</p>
                                      </div>
                                      <div className="relative shrink-0 w-full" data-name="Input">
                                        <div className="content-stretch flex flex-col items-start relative w-full">
                                          <div className="relative shrink-0 w-full" data-name="Input">
                                            <div className="content-stretch flex flex-col items-start relative w-full">
                                              <div className="relative shrink-0 w-full" data-name="_input-small">
                                                <div className="content-stretch flex flex-col gap-[8px] items-start relative w-full">
                                                  <div className="bg-white relative shrink-0 w-full" data-name="Input">
                                                    <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] w-full">
                                                      <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Content">
                                                        <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Placeholder">
                                                          <div className="content-stretch flex items-start p-[8px] relative w-full">
                                                            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-h-px min-w-px not-italic relative text-[#1f2937] text-[13px] tracking-[0.065px]">INV-008</p>
                                                          </div>
                                                        </div>
                                                      </div>
                                                      <div className="content-stretch flex gap-[8px] items-center p-[8px] shrink-0" data-name="Trailing" />
                                                    </div>
                                                    <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
                                  <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-[204.67px]">
                                    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0 w-full">
                                      <div className="content-stretch flex gap-[4px] items-center px-[8px] relative shrink-0">
                                        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[13px] text-black tracking-[0.065px] whitespace-nowrap">Original Invoice Date</p>
                                      </div>
                                      <div className="relative shrink-0 w-full" data-name="Input">
                                        <div className="content-stretch flex flex-col items-start relative w-full">
                                          <div className="relative shrink-0 w-full" data-name="Input">
                                            <div className="content-stretch flex flex-col items-start relative w-full">
                                              <div className="relative shrink-0 w-full" data-name="_input-small">
                                                <div className="content-stretch flex flex-col gap-[8px] items-start relative w-full">
                                                  <div className="bg-white relative shrink-0 w-full" data-name="Input">
                                                    <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] w-full">
                                                      <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Content">
                                                        <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Placeholder">
                                                          <div className="content-stretch flex items-start p-[8px] relative w-full">
                                                            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-h-px min-w-px not-italic relative text-[#1f2937] text-[13px] tracking-[0.065px]">01-12-2025</p>
                                                          </div>
                                                        </div>
                                                      </div>
                                                      <div className="content-stretch flex gap-[8px] items-center p-[8px] relative shrink-0" data-name="Trailing">
                                                        <div className="overflow-clip relative shrink-0 size-[14px]" data-name="calendar-days">
                                                          <div className="absolute inset-[16.67%_12.5%_8.33%_12.5%]" data-name="Vector">
                                                            <div className="absolute inset-[-4.76%]">
                                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.5 11.5">
                                                                <path d={svgPaths.p3ba5ea00} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                                              </svg>
                                                            </div>
                                                          </div>
                                                          <div className="absolute bottom-3/4 left-[66.67%] right-[33.33%] top-[8.33%]" data-name="Vector">
                                                            <div className="absolute inset-[-21.43%_-0.5px]">
                                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 3.33333">
                                                                <path d="M0.5 0.5V2.83333" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                                              </svg>
                                                            </div>
                                                          </div>
                                                          <div className="absolute bottom-3/4 left-[33.33%] right-[66.67%] top-[8.33%]" data-name="Vector">
                                                            <div className="absolute inset-[-21.43%_-0.5px]">
                                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 3.33333">
                                                                <path d="M0.5 0.5V2.83333" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                                              </svg>
                                                            </div>
                                                          </div>
                                                          <div className="absolute inset-[41.67%_12.5%_58.33%_12.5%]" data-name="Vector">
                                                            <div className="absolute inset-[-0.5px_-4.76%]">
                                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.5 1">
                                                                <path d="M0.5 0.5H11" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                                              </svg>
                                                            </div>
                                                          </div>
                                                          <div className="absolute inset-[58.33%_66.62%_41.67%_33.33%]" data-name="Vector">
                                                            <div className="absolute inset-[-0.5px]">
                                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.00583 1">
                                                                <path d="M0.5 0.5H0.505833" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                                              </svg>
                                                            </div>
                                                          </div>
                                                          <div className="absolute bottom-[41.67%] left-1/2 right-[49.96%] top-[58.33%]" data-name="Vector">
                                                            <div className="absolute inset-[-0.5px]">
                                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.00583 1">
                                                                <path d="M0.5 0.5H0.505833" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                                              </svg>
                                                            </div>
                                                          </div>
                                                          <div className="absolute inset-[58.33%_33.29%_41.67%_66.67%]" data-name="Vector">
                                                            <div className="absolute inset-[-0.5px]">
                                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.00583 1">
                                                                <path d="M0.5 0.5H0.505833" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                                              </svg>
                                                            </div>
                                                          </div>
                                                          <div className="absolute bottom-1/4 left-[33.33%] right-[66.62%] top-3/4" data-name="Vector">
                                                            <div className="absolute inset-[-0.5px]">
                                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.00583 1">
                                                                <path d="M0.5 0.5H0.505833" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                                              </svg>
                                                            </div>
                                                          </div>
                                                          <div className="absolute bottom-1/4 left-1/2 right-[49.96%] top-3/4" data-name="Vector">
                                                            <div className="absolute inset-[-0.5px]">
                                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.00583 1">
                                                                <path d="M0.5 0.5H0.505833" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                                              </svg>
                                                            </div>
                                                          </div>
                                                          <div className="absolute bottom-1/4 left-[66.67%] right-[33.29%] top-3/4" data-name="Vector">
                                                            <div className="absolute inset-[-0.5px]">
                                                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.00583 1">
                                                                <path d="M0.5 0.5H0.505833" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                                              </svg>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                    <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-[204.67px]">
                                    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0 w-full">
                                      <div className="content-stretch flex gap-[4px] items-center px-[8px] relative shrink-0">
                                        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[13px] text-black tracking-[0.065px] whitespace-nowrap">Place of Supply</p>
                                      </div>
                                      <div className="relative shrink-0 w-full" data-name="Input">
                                        <div className="content-stretch flex flex-col items-start relative w-full">
                                          <div className="relative shrink-0 w-full" data-name="Input">
                                            <div className="content-stretch flex flex-col items-start relative w-full">
                                              <div className="relative shrink-0 w-full" data-name="_input-small">
                                                <div className="content-stretch flex flex-col gap-[8px] items-start relative w-full">
                                                  <div className="bg-white relative shrink-0 w-full" data-name="Input">
                                                    <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] w-full">
                                                      <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Content">
                                                        <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Placeholder">
                                                          <div className="content-stretch flex items-start p-[8px] relative w-full">
                                                            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-h-px min-w-px not-italic relative text-[#1f2937] text-[13px] tracking-[0.065px]">Telangana (36)</p>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                    <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col gap-[16px] items-start p-[8px] relative shrink-0 w-[650px]" data-name="Component 48">
                            <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[14px] tracking-[0.07px] whitespace-nowrap">E-Invoice</p>
                            <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full">
                              <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
                                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                                  <div className="content-stretch flex items-center relative shrink-0 w-full">
                                    <div className="content-stretch flex flex-[1_0_0] flex-col h-[54px] items-start justify-center min-h-px min-w-px relative">
                                      <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0 w-full">
                                        <div className="content-stretch flex gap-[4px] items-center px-[8px] relative shrink-0 w-[82px]">
                                          <p className="font-['Inter:Medium',sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[13px] tracking-[0.065px] whitespace-nowrap">
                                            <span className="leading-[normal]">{`IRN `}</span>
                                            <span className="leading-[normal] text-[#ef4444]">*</span>
                                          </p>
                                        </div>
                                        <div className="relative shrink-0 w-full" data-name="Input">
                                          <div className="content-stretch flex flex-col items-start relative w-full">
                                            <div className="relative shrink-0 w-full" data-name="Input">
                                              <div className="content-stretch flex flex-col items-start relative w-full">
                                                <div className="relative shrink-0 w-full" data-name="_input-small">
                                                  <div className="content-stretch flex flex-col gap-[8px] items-start relative w-full">
                                                    <div className="bg-white relative shrink-0 w-full" data-name="Input">
                                                      <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] w-full">
                                                        <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Content">
                                                          <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Placeholder">
                                                            <div className="content-stretch flex items-start p-[8px] relative w-full">
                                                              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-h-px min-w-px not-italic relative text-[#1f2937] text-[13px] tracking-[0.065px]">35054cc24d97033afc24f49ec4444dbab81f542c555f9d30359dc75794e06bbe</p>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0">
                                <div className="content-stretch flex gap-[4px] items-center px-[8px] relative shrink-0">
                                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[13px] tracking-[0.065px] whitespace-nowrap">QR Code</p>
                                </div>
                                <div className="content-stretch flex items-center justify-center py-[8px] relative rounded-[5.12px] shrink-0 w-[193px]">
                                  <div aria-hidden="true" className="absolute border-[#6366f1] border-[0.64px] border-solid inset-0 pointer-events-none rounded-[5.12px]" />
                                  <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center justify-center min-h-px min-w-px relative">
                                    <div className="overflow-clip relative shrink-0 size-[20px]" data-name="upload">
                                      <div className="absolute inset-[62.5%_12.5%_12.5%_12.5%]" data-name="Vector">
                                        <div className="absolute inset-[-10%_-3.33%]">
                                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 6">
                                            <path d={svgPaths.p73c1480} id="Vector" stroke="var(--stroke-0, #4338CA)" strokeLinecap="round" strokeLinejoin="round" />
                                          </svg>
                                        </div>
                                      </div>
                                      <div className="absolute inset-[12.5%_29.17%_66.67%_29.17%]" data-name="Vector">
                                        <div className="absolute inset-[-12%_-6%]">
                                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 5.16667">
                                            <path d={svgPaths.p36d24100} id="Vector" stroke="var(--stroke-0, #4338CA)" strokeLinecap="round" strokeLinejoin="round" />
                                          </svg>
                                        </div>
                                      </div>
                                      <div className="absolute bottom-[37.5%] left-1/2 right-1/2 top-[12.5%]" data-name="Vector">
                                        <div className="absolute inset-[-5%_-0.5px]">
                                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 11">
                                            <path d="M0.5 0.5V10.5" id="Vector" stroke="var(--stroke-0, #4338CA)" strokeLinecap="round" strokeLinejoin="round" />
                                          </svg>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0" data-name="Content">
                                      <div className="content-stretch flex gap-[5px] items-start justify-center relative shrink-0" data-name="Title">
                                        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#6b7280] text-[12px] tracking-[0.06px] whitespace-nowrap">Upload QR Image Here</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
                            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px min-w-px relative">
                              <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[14px] tracking-[0.07px] whitespace-nowrap">Recipient (TO)</p>
                              <div className="content-stretch flex gap-[16px] h-[54px] items-start relative shrink-0 w-[650px]">
                                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[3.63px] items-start justify-center min-h-px min-w-px relative">
                                  <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative shrink-0 w-full">
                                    <div className="relative shrink-0 w-full">
                                      <div className="flex flex-row items-center justify-center size-full">
                                        <div className="content-stretch flex items-center justify-center px-[8px] relative w-full">
                                          <p className="flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium h-[14px] leading-[0] min-h-px min-w-px not-italic relative text-[#ef4444] text-[0px] text-[13px] tracking-[0.065px]">
                                            <span className="leading-[normal] text-[#1f2937]">{`Customer Name `}</span>
                                            <span className="leading-[normal]">*</span>
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Input">
                                      <div className="relative shrink-0 w-full" data-name="Input">
                                        <div className="content-stretch flex flex-col items-start relative w-full">
                                          <div className="relative shrink-0 w-full" data-name="_input-small">
                                            <div className="content-stretch flex flex-col gap-[8px] items-start relative w-full">
                                              <div className="bg-white relative rounded-[8px] shrink-0 w-full" data-name="Input">
                                                <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] w-full">
                                                  <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Content">
                                                    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Placeholder">
                                                      <div className="content-stretch flex items-start p-[8px] relative w-full">
                                                        <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-h-px min-w-px not-italic relative text-[#1f2937] text-[13px] tracking-[0.065px]">Vibrant Infrastructure`</p>
                                                      </div>
                                                    </div>
                                                  </div>
                                                  <div className="content-stretch flex gap-[8px] items-center p-[8px] relative shrink-0" data-name="Trailing">
                                                    <div className="overflow-clip relative shrink-0 size-[14px]" data-name="chevrons-up-down">
                                                      <div className="absolute inset-[62.5%_29.17%_16.67%_29.17%]" data-name="Vector">
                                                        <div className="absolute inset-[-17.14%_-8.57%]">
                                                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.83333 3.91667">
                                                            <path d={svgPaths.p12691a80} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                                          </svg>
                                                        </div>
                                                      </div>
                                                      <div className="absolute inset-[16.67%_29.17%_62.5%_29.17%]" data-name="Vector">
                                                        <div className="absolute inset-[-17.14%_-8.57%]">
                                                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.83333 3.91667">
                                                            <path d={svgPaths.pdd02780} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                                          </svg>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                                <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
                                  <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0 w-full">
                                    <div className="content-stretch flex gap-[4px] items-center px-[8px] relative shrink-0">
                                      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#ef4444] text-[13px] tracking-[0.065px] whitespace-nowrap">
                                        <span className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] text-[#1f2937]">{`Customer Type `}</span>
                                        <span className="leading-[normal]">*</span>
                                      </p>
                                    </div>
                                    <div className="relative shrink-0 w-full" data-name="Input">
                                      <div className="content-stretch flex flex-col items-start relative w-full">
                                        <div className="relative shrink-0 w-full" data-name="Input">
                                          <div className="content-stretch flex flex-col items-start relative w-full">
                                            <div className="relative shrink-0 w-full" data-name="_input-small">
                                              <div className="content-stretch flex flex-col gap-[8px] items-start relative w-full">
                                                <div className="bg-white relative shrink-0 w-full" data-name="Input">
                                                  <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] w-full">
                                                    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Content">
                                                      <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Placeholder">
                                                        <div className="content-stretch flex items-start p-[8px] relative w-full">
                                                          <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-h-px min-w-px not-italic relative text-[#1f2937] text-[13px] tracking-[0.065px]">Registered (Has GSTIN)</p>
                                                        </div>
                                                      </div>
                                                    </div>
                                                    <div className="content-stretch flex gap-[8px] items-center p-[8px] relative shrink-0" data-name="Trailing">
                                                      <div className="opacity-0 overflow-clip relative shrink-0 size-[14px]" data-name="settings">
                                                        <div className="absolute inset-[8.33%_12.43%]" data-name="Vector">
                                                          <div className="absolute inset-[-4.29%_-4.75%]">
                                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.5205 12.6667">
                                                              <path d={svgPaths.p10c91400} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                                            </svg>
                                                          </div>
                                                        </div>
                                                        <div className="absolute inset-[37.5%]" data-name="Vector">
                                                          <div className="absolute inset-[-14.29%]">
                                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.5 4.5">
                                                              <path d={svgPaths.p26b7b480} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                                            </svg>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                  <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start justify-center min-h-px min-w-px relative">
                                  <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0 w-full">
                                    <div className="content-stretch flex gap-[4px] items-center justify-center px-[8px] relative shrink-0">
                                      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[13px] tracking-[0.065px] w-[89px]">GSTIN/UIN</p>
                                    </div>
                                    <div className="relative shrink-0 w-full" data-name="Input">
                                      <div className="flex flex-col items-center justify-center size-full">
                                        <div className="content-stretch flex flex-col items-center justify-center relative w-full">
                                          <div className="relative shrink-0 w-full" data-name="Input">
                                            <div className="content-stretch flex flex-col items-start relative w-full">
                                              <div className="relative shrink-0 w-full" data-name="_input-small">
                                                <div className="content-stretch flex flex-col gap-[8px] items-start relative w-full">
                                                  <div className="bg-white relative shrink-0 w-full" data-name="Input">
                                                    <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] w-full">
                                                      <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Content">
                                                        <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Placeholder">
                                                          <div className="content-stretch flex items-start p-[8px] relative w-full">
                                                            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-h-px min-w-px not-italic relative text-[#1f2937] text-[13px] tracking-[0.065px]">29AAAAA0000A1Z5</p>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                    <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="content-stretch flex flex-col items-start relative shrink-0 w-[650px]">
                                <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
                                  <div className="content-stretch flex flex-[1_0_0] flex-col h-[54px] items-start justify-center min-h-px min-w-px relative">
                                    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0 w-full">
                                      <div className="content-stretch flex gap-[4px] items-center px-[8px] relative shrink-0 w-[82px]">
                                        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[13px] tracking-[0.065px] whitespace-nowrap">
                                          <span className="leading-[normal]">{`Customer ID `}</span>
                                          <span className="leading-[normal] text-[#ef4444]">*</span>
                                        </p>
                                      </div>
                                      <div className="relative shrink-0 w-full" data-name="Input">
                                        <div className="content-stretch flex flex-col items-start relative w-full">
                                          <div className="relative shrink-0 w-full" data-name="Input">
                                            <div className="content-stretch flex flex-col items-start relative w-full">
                                              <div className="relative shrink-0 w-full" data-name="_input-small">
                                                <div className="content-stretch flex flex-col gap-[8px] items-start relative w-full">
                                                  <div className="bg-white relative shrink-0 w-full" data-name="Input">
                                                    <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] w-full">
                                                      <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Content">
                                                        <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Placeholder">
                                                          <div className="content-stretch flex items-start p-[8px] relative w-full">
                                                            <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-h-px min-w-px not-italic relative text-[#1f2937] text-[13px] tracking-[0.065px]">01112</p>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                    <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="flex flex-row items-center self-stretch">
                                    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[206px]">
                                      <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0 w-full">
                                        <div className="relative shrink-0 w-full">
                                          <div className="flex flex-row items-center size-full">
                                            <div className="content-stretch flex gap-[4px] items-center px-[8px] relative w-full">
                                              <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[13px] tracking-[0.065px] whitespace-nowrap">Contact No.</p>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="relative shrink-0 w-full" data-name="Input">
                                          <div className="content-stretch flex flex-col items-start relative w-full">
                                            <div className="relative shrink-0 w-full" data-name="Input">
                                              <div className="content-stretch flex flex-col items-start relative w-full">
                                                <div className="relative shrink-0 w-full" data-name="_input-small">
                                                  <div className="content-stretch flex flex-col gap-[8px] items-start relative w-full">
                                                    <div className="bg-white relative shrink-0 w-full" data-name="Input">
                                                      <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] w-full">
                                                        <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Content">
                                                          <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Placeholder">
                                                            <div className="content-stretch flex items-start p-[8px] relative w-full">
                                                              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-h-px min-w-px not-italic relative text-[#1f2937] text-[13px] tracking-[0.065px]">+91 - 9876543234</p>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="flex flex-row items-center self-stretch">
                                    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[206px]">
                                      <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0 w-full">
                                        <div className="content-stretch flex gap-[4px] items-center px-[8px] relative shrink-0">
                                          <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[13px] tracking-[0.065px] whitespace-nowrap">Email</p>
                                        </div>
                                        <div className="relative shrink-0 w-full" data-name="Input">
                                          <div className="content-stretch flex flex-col items-start relative w-full">
                                            <div className="relative shrink-0 w-full" data-name="Input">
                                              <div className="content-stretch flex flex-col items-start relative w-full">
                                                <div className="relative shrink-0 w-full" data-name="_input-small">
                                                  <div className="content-stretch flex flex-col gap-[8px] items-start relative w-full">
                                                    <div className="bg-white relative shrink-0 w-full" data-name="Input">
                                                      <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] w-full">
                                                        <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Content">
                                                          <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Placeholder">
                                                            <div className="content-stretch flex items-start p-[8px] relative w-full">
                                                              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-h-px min-w-px not-italic relative text-[#1f2937] text-[13px] tracking-[0.065px]">Rohit@gmail.com</p>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full">
                                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px min-w-px relative">
                                  <div className="content-stretch flex gap-[4px] items-center px-[8px] relative shrink-0">
                                    <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[13px] tracking-[0.065px] whitespace-nowrap">Billing Address:</p>
                                  </div>
                                  <div className="relative shrink-0 w-full" data-name="Input">
                                    <div className="content-stretch flex flex-col items-start relative w-full">
                                      <div className="relative shrink-0 w-full" data-name="_input-small">
                                        <div className="content-stretch flex flex-col gap-[8px] items-start relative w-full">
                                          <div className="bg-white relative shrink-0 w-full" data-name="Input">
                                            <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit] w-full">
                                              <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Content">
                                                <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Placeholder">
                                                  <div className="content-stretch flex items-start p-[8px] relative w-full">
                                                    <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-h-px min-w-px not-italic relative text-[#1f2937] text-[13px] tracking-[0.065px]">242/A Phase-3 IDL Jubliee Hills,Hyderabad,Telangana</p>
                                                  </div>
                                                </div>
                                              </div>
                                              <div className="content-stretch flex gap-[8px] items-center p-[8px] relative shrink-0" data-name="Trailing">
                                                <div className="overflow-clip relative shrink-0 size-[14px]" data-name="pencil-line">
                                                  <div className="absolute bottom-[16.67%] left-1/2 right-[12.5%] top-[83.33%]" data-name="Vector">
                                                    <div className="absolute inset-[-0.5px_-9.52%]">
                                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.25 1">
                                                        <path d="M0.5 0.5H5.75" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                                      </svg>
                                                    </div>
                                                  </div>
                                                  <div className="absolute inset-[11.99%_16.16%_16.67%_12.5%]" data-name="Vector">
                                                    <div className="absolute inset-[-5.01%]">
                                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.9874 10.9874">
                                                        <path d={svgPaths.p1021d700} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                                      </svg>
                                                    </div>
                                                  </div>
                                                  <div className="absolute bottom-[66.67%] left-[62.5%] right-1/4 top-[20.83%]" data-name="Vector">
                                                    <div className="absolute inset-[-28.57%]">
                                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.75 2.75">
                                                        <path d="M0.5 0.5L2.25 2.25" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                                      </svg>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                            <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px min-w-px relative">
                                  <div className="content-stretch flex gap-[4px] items-center px-[8px] relative shrink-0">
                                    <p className="font-['Inter:Medium',sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[13px] tracking-[0.065px] whitespace-nowrap">
                                      <span className="leading-[normal]">Shipping Address</span>
                                      <span className="leading-[normal] text-[#ef4444]">{` *`}</span>
                                      <span className="leading-[normal]">:</span>
                                    </p>
                                  </div>
                                  <div className="relative shrink-0 w-full" data-name="Input">
                                    <div className="content-stretch flex flex-col items-start relative w-full">
                                      <div className="relative shrink-0 w-full" data-name="_input-small">
                                        <div className="content-stretch flex flex-col gap-[8px] items-start relative w-full">
                                          <div className="bg-white relative shrink-0 w-full" data-name="Input">
                                            <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit] w-full">
                                              <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Content">
                                                <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Placeholder">
                                                  <div className="content-stretch flex items-start p-[8px] relative w-full">
                                                    <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-h-px min-w-px not-italic relative text-[#1f2937] text-[13px] tracking-[0.065px]">242/A Phase-3 IDL Jubliee Hills,Hyderabad,Telangana</p>
                                                  </div>
                                                </div>
                                              </div>
                                              <div className="content-stretch flex gap-[8px] items-center p-[8px] relative shrink-0" data-name="Trailing">
                                                <div className="overflow-clip relative shrink-0 size-[14px]" data-name="pencil-line">
                                                  <div className="absolute bottom-[16.67%] left-1/2 right-[12.5%] top-[83.33%]" data-name="Vector">
                                                    <div className="absolute inset-[-0.5px_-9.52%]">
                                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.25 1">
                                                        <path d="M0.5 0.5H5.75" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                                      </svg>
                                                    </div>
                                                  </div>
                                                  <div className="absolute inset-[11.99%_16.16%_16.67%_12.5%]" data-name="Vector">
                                                    <div className="absolute inset-[-5.01%]">
                                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.9874 10.9874">
                                                        <path d={svgPaths.p1021d700} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                                      </svg>
                                                    </div>
                                                  </div>
                                                  <div className="absolute bottom-[66.67%] left-[62.5%] right-1/4 top-[20.83%]" data-name="Vector">
                                                    <div className="absolute inset-[-28.57%]">
                                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.75 2.75">
                                                        <path d="M0.5 0.5L2.25 2.25" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                                      </svg>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                            <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="content-stretch flex flex-col items-center justify-center relative shrink-0">
                                    <div className="content-stretch flex gap-[8px] items-center pl-[8px] relative shrink-0" data-name="Label">
                                      <CheckIcon className="bg-[#6366f1] relative rounded-[4px] shrink-0 size-[14px]" property1="Variant2" />
                                      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[12.8px] not-italic relative shrink-0 text-[#6b7280] text-[12px] tracking-[0.06px] whitespace-nowrap">Same as Billing Address</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col items-start p-[8px] relative shrink-0 w-[650px]">
                            <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
                              <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[14px] tracking-[0.07px] w-full">Reason For Credit Note</p>
                              <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative shrink-0 w-full">
                                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                                  <div className="content-stretch flex gap-[80px] items-center relative shrink-0 w-full">
                                    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Label">
                                      <div className="relative rounded-[4px] shrink-0 size-[14px]" data-name="Check Icon">
                                        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                                          <div className="content-stretch flex items-center justify-center relative size-full">
                                            <div className="overflow-clip shrink-0 size-[14px]" data-name="check" />
                                          </div>
                                        </div>
                                        <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[4px]" />
                                      </div>
                                      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[12px] tracking-[0.06px] whitespace-nowrap">Sales Return</p>
                                    </div>
                                    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Label">
                                      <div className="relative rounded-[4px] shrink-0 size-[14px]" data-name="Check Icon">
                                        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                                          <div className="content-stretch flex items-center justify-center relative size-full">
                                            <div className="overflow-clip shrink-0 size-[14px]" data-name="check" />
                                          </div>
                                        </div>
                                        <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[4px]" />
                                      </div>
                                      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[12px] tracking-[0.06px] whitespace-nowrap">Post Sale Difference</p>
                                    </div>
                                    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Label">
                                      <div className="relative rounded-[4px] shrink-0 size-[14px]" data-name="Check Icon">
                                        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                                          <div className="content-stretch flex items-center justify-center relative size-full">
                                            <div className="overflow-clip shrink-0 size-[14px]" data-name="check" />
                                          </div>
                                        </div>
                                        <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[4px]" />
                                      </div>
                                      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[12px] tracking-[0.06px] whitespace-nowrap">{`Deficiency in service `}</p>
                                    </div>
                                  </div>
                                </div>
                                <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Label">
                                  <div className="relative rounded-[4px] shrink-0 size-[14px]" data-name="Check Icon">
                                    <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                                      <div className="content-stretch flex items-center justify-center relative size-full">
                                        <div className="overflow-clip shrink-0 size-[14px]" data-name="check" />
                                      </div>
                                    </div>
                                    <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[4px]" />
                                  </div>
                                  <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[12px] tracking-[0.06px] whitespace-nowrap">Other :</p>
                                  <div className="relative shrink-0 w-[280px]" data-name="_input-small">
                                    <div className="content-stretch flex flex-col gap-[8px] items-start relative w-full">
                                      <div className="bg-white relative shrink-0 w-full" data-name="Input">
                                        <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit] w-full">
                                          <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Content">
                                            <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Placeholder">
                                              <div className="content-stretch flex items-start p-[8px] relative w-full">
                                                <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-h-px min-w-px not-italic relative text-[#1f2937] text-[13px] tracking-[0.065px]">{` `}</p>
                                              </div>
                                            </div>
                                          </div>
                                          <div className="content-stretch flex gap-[8px] items-center p-[8px] relative shrink-0" data-name="Trailing">
                                            <div className="overflow-clip relative shrink-0 size-[14px]" data-name="pencil-line">
                                              <div className="absolute bottom-[16.67%] left-1/2 right-[12.5%] top-[83.33%]" data-name="Vector">
                                                <div className="absolute inset-[-0.5px_-9.52%]">
                                                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.25 1">
                                                    <path d="M0.5 0.5H5.75" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                                  </svg>
                                                </div>
                                              </div>
                                              <div className="absolute inset-[11.99%_16.16%_16.67%_12.5%]" data-name="Vector">
                                                <div className="absolute inset-[-5.01%]">
                                                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.9874 10.9874">
                                                    <path d={svgPaths.p1021d700} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                                  </svg>
                                                </div>
                                              </div>
                                              <div className="absolute bottom-[66.67%] left-[62.5%] right-1/4 top-[20.83%]" data-name="Vector">
                                                <div className="absolute inset-[-28.57%]">
                                                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.75 2.75">
                                                    <path d="M0.5 0.5L2.25 2.25" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                                  </svg>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                        <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col gap-[8px] items-start relative rounded-[8px] shrink-0 w-full" data-name="Items">
                            <div className="relative shrink-0">
                              <div className="overflow-clip rounded-[inherit] size-full">
                                <div className="content-stretch flex flex-col items-start relative">
                                  <div className="bg-white relative rounded-[4px] shrink-0 w-[1228.623px]" data-name="Table">
                                    <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
                                      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Body">
                                        <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[21px]" data-name="Column">
                                          <div className="bg-[#f8fafc] h-[24.61px] relative shrink-0 w-full" data-name="Table Header Cell">
                                            <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                            <div className="content-stretch flex items-start p-[8px] size-full" />
                                          </div>
                                          <div className="h-[48px] relative shrink-0 w-full" data-name="Table Cell">
                                            <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                            <div className="flex flex-row items-center size-full">
                                              <div className="size-full" />
                                            </div>
                                          </div>
                                          <div className="h-[40px] relative shrink-0 w-full" data-name="Table Cell">
                                            <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                            <div className="flex flex-row items-center size-full">
                                              <div className="content-stretch flex items-center px-[8px] relative size-full">
                                                <div className="overflow-clip relative shrink-0 size-[16px]" data-name="grip-vertical">
                                                  <div className="absolute inset-[45.83%_58.33%_45.83%_33.33%]" data-name="Vector">
                                                    <div className="absolute inset-[-37.5%]">
                                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.33333 2.33333">
                                                        <path d={svgPaths.padc050} id="Vector" stroke="var(--stroke-0, #4B5563)" strokeLinecap="round" strokeLinejoin="round" />
                                                      </svg>
                                                    </div>
                                                  </div>
                                                  <div className="absolute bottom-3/4 left-[33.33%] right-[58.33%] top-[16.67%]" data-name="Vector">
                                                    <div className="absolute inset-[-37.5%]">
                                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.33333 2.33333">
                                                        <path d={svgPaths.padc050} id="Vector" stroke="var(--stroke-0, #4B5563)" strokeLinecap="round" strokeLinejoin="round" />
                                                      </svg>
                                                    </div>
                                                  </div>
                                                  <div className="absolute bottom-[16.67%] left-[33.33%] right-[58.33%] top-3/4" data-name="Vector">
                                                    <div className="absolute inset-[-37.5%]">
                                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.33333 2.33333">
                                                        <path d={svgPaths.padc050} id="Vector" stroke="var(--stroke-0, #4B5563)" strokeLinecap="round" strokeLinejoin="round" />
                                                      </svg>
                                                    </div>
                                                  </div>
                                                  <div className="absolute inset-[45.83%_33.33%_45.83%_58.33%]" data-name="Vector">
                                                    <div className="absolute inset-[-37.5%]">
                                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.33333 2.33333">
                                                        <path d={svgPaths.padc050} id="Vector" stroke="var(--stroke-0, #4B5563)" strokeLinecap="round" strokeLinejoin="round" />
                                                      </svg>
                                                    </div>
                                                  </div>
                                                  <div className="absolute bottom-3/4 left-[58.33%] right-[33.33%] top-[16.67%]" data-name="Vector">
                                                    <div className="absolute inset-[-37.5%]">
                                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.33333 2.33333">
                                                        <path d={svgPaths.padc050} id="Vector" stroke="var(--stroke-0, #4B5563)" strokeLinecap="round" strokeLinejoin="round" />
                                                      </svg>
                                                    </div>
                                                  </div>
                                                  <div className="absolute bottom-[16.67%] left-[58.33%] right-[33.33%] top-3/4" data-name="Vector">
                                                    <div className="absolute inset-[-37.5%]">
                                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.33333 2.33333">
                                                        <path d={svgPaths.padc050} id="Vector" stroke="var(--stroke-0, #4B5563)" strokeLinecap="round" strokeLinejoin="round" />
                                                      </svg>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[26px]" data-name="Column">
                                          <div className="bg-[#f8fafc] h-[24.61px] relative shrink-0 w-full" data-name="Table Header Cell">
                                            <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                            <div className="content-stretch flex gap-[6.153px] items-start p-[8px] relative size-full">
                                              <p className="font-['Inter:Medium',sans-serif] font-medium leading-[9.844px] not-italic relative shrink-0 text-[#6b7280] text-[7.383px] tracking-[0.0369px] whitespace-nowrap">#</p>
                                            </div>
                                          </div>
                                          <div className="h-[48px] relative shrink-0 w-full" data-name="Table Cell">
                                            <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                            <div className="flex flex-row items-center size-full">
                                              <div className="content-stretch flex items-center px-[8px] relative size-full">
                                                <div className="content-stretch flex h-full items-center relative shrink-0 w-[6px]">
                                                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-[12.305px] not-italic relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.065px] whitespace-nowrap">1</p>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div className="h-[40px] relative shrink-0 w-full" data-name="Table Cell">
                                            <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                            <div className="flex flex-row items-center size-full">
                                              <div className="content-stretch flex items-center px-[8px] relative size-full">
                                                <div className="content-stretch flex h-full items-center relative shrink-0 w-[6px]">
                                                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-[12.305px] not-italic relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.065px] whitespace-nowrap">2</p>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[238.623px]" data-name="Column">
                                          <div className="bg-[#f8fafc] content-stretch flex gap-[6.153px] h-[24.61px] items-end px-[8px] py-[4px] relative shrink-0 w-[238.623px]" data-name="Table Header Cell">
                                            <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                            <p className="capitalize font-['Inter:Medium',sans-serif] font-medium leading-[9.844px] not-italic relative shrink-0 text-[#6b7280] text-[10px] tracking-[0.05px] whitespace-nowrap">Description</p>
                                          </div>
                                          <div className="content-stretch flex flex-col h-[48px] items-start justify-center p-[8px] relative shrink-0 w-[239px]" data-name="Table Cell">
                                            <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
                                              <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-h-px min-w-px not-italic relative text-[#1f2937] text-[13px] tracking-[0.065px]">Panoramic Padel Court Installation cost</p>
                                              <div className="content-stretch flex gap-[8px] items-center p-[8px] relative shrink-0" data-name="Trailing">
                                                <ChevronsUpDown className="overflow-clip relative shrink-0 size-[14px]" />
                                              </div>
                                            </div>
                                          </div>
                                          <div className="content-stretch flex flex-col h-[40px] items-start justify-center p-[8px] relative shrink-0 w-[238.623px]" data-name="Table Cell">
                                            <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
                                              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.065px] whitespace-nowrap">Type or search item</p>
                                              <div className="content-stretch flex gap-[8px] items-center p-[8px] relative shrink-0" data-name="Trailing">
                                                <ChevronsUpDown className="overflow-clip relative shrink-0 size-[14px]" />
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="relative shrink-0 w-[81px]" data-name="Column">
                                          <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
                                            <div className="bg-[#f8fafc] h-[24.61px] relative shrink-0 w-full" data-name="Table Header Cell">
                                              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                              <div className="flex flex-row items-center justify-end size-full">
                                                <div className="content-stretch flex gap-[6.153px] items-center justify-end px-[8px] py-[4px] relative size-full">
                                                  <p className="capitalize font-['Inter:Medium',sans-serif] font-medium leading-[9.844px] not-italic relative shrink-0 text-[#6b7280] text-[10px] tracking-[0.05px] whitespace-nowrap">HSN/SAC</p>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="h-[48px] relative shrink-0 w-full" data-name="Table Cell">
                                              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                              <div className="flex flex-row items-center size-full">
                                                <div className="content-stretch flex items-center px-[9.844px] relative size-full">
                                                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-[46px]">
                                                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                                                      <div className="content-stretch flex flex-col items-start relative shrink-0">
                                                        <div className="content-stretch flex flex-col items-start justify-center relative shrink-0">
                                                          <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-[46px]">
                                                            <div className="content-stretch flex items-start relative shrink-0 w-full">
                                                              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[13px] tracking-[0.065px] whitespace-nowrap">00004</p>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="h-[40px] relative shrink-0 w-full" data-name="Table Cell">
                                              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                              <div className="flex flex-row items-center justify-end size-full">
                                                <div className="content-stretch flex items-center justify-end px-[9.844px] relative size-full">
                                                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-[7px]">
                                                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                                                      <div className="content-stretch flex flex-col items-start relative shrink-0">
                                                        <div className="content-stretch flex flex-col items-start justify-center relative shrink-0">
                                                          <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-[7px]">
                                                            <div className="content-stretch flex items-start relative shrink-0 w-full">
                                                              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#6b7280] text-[12px] text-center tracking-[0.06px] whitespace-nowrap">-</p>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.615px] border-solid inset-0 pointer-events-none" />
                                        </div>
                                        <div className="content-stretch flex flex-col items-end overflow-clip relative shrink-0" data-name="Column">
                                          <div className="bg-[#f8fafc] h-[24.61px] relative shrink-0 w-full" data-name="Table Header Cell">
                                            <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                            <div className="flex flex-row items-center justify-center size-full">
                                              <div className="content-stretch flex gap-[6.153px] items-center justify-center px-[8px] py-[4px] relative size-full">
                                                <p className="capitalize font-['Inter:Medium',sans-serif] font-medium leading-[9.844px] not-italic relative shrink-0 text-[#6b7280] text-[10px] tracking-[0.05px] whitespace-nowrap">qty.</p>
                                              </div>
                                            </div>
                                          </div>
                                          <div className="content-stretch flex h-[48px] items-center px-[8px] relative shrink-0" data-name="Table Cell">
                                            <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                            <div className="relative shrink-0" data-name="Number">
                                              <div className="content-stretch flex flex-col items-start relative">
                                                <div className="relative shrink-0" data-name="Input">
                                                  <div className="content-stretch flex flex-col items-start relative">
                                                    <div className="relative shrink-0" data-name="_input-small">
                                                      <div className="content-stretch flex flex-col gap-[8px] items-start relative">
                                                        <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0" data-name="Input">
                                                          <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                                            <div className="content-stretch flex items-start p-[8px] relative shrink-0" data-name="Placeholder">
                                                              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[13px] tracking-[0.065px] whitespace-nowrap">2.00</p>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div className="content-stretch flex h-[40px] items-center px-[8px] relative shrink-0" data-name="Table Cell">
                                            <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                            <div className="relative shrink-0" data-name="Number">
                                              <div className="content-stretch flex flex-col items-start relative">
                                                <div className="relative shrink-0" data-name="Input">
                                                  <div className="content-stretch flex flex-col items-start relative">
                                                    <div className="relative shrink-0" data-name="_input-small">
                                                      <div className="content-stretch flex flex-col gap-[8px] items-start relative">
                                                        <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0" data-name="Input">
                                                          <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                                            <div className="content-stretch flex items-start p-[8px] relative shrink-0" data-name="Placeholder">
                                                              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#6b7280] text-[12px] text-center tracking-[0.06px] whitespace-nowrap">-</p>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="relative shrink-0 w-[81px]" data-name="Column">
                                          <div className="content-stretch flex flex-col items-end overflow-clip relative rounded-[inherit] w-full">
                                            <div className="bg-[#f8fafc] h-[24.61px] relative shrink-0 w-full" data-name="Table Header Cell">
                                              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                              <div className="flex flex-row items-center justify-center size-full">
                                                <div className="content-stretch flex gap-[6.153px] items-center justify-center px-[8px] py-[4px] relative size-full">
                                                  <p className="capitalize font-['Inter:Medium',sans-serif] font-medium leading-[9.844px] not-italic relative shrink-0 text-[#6b7280] text-[10px] tracking-[0.05px] whitespace-nowrap">rate</p>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="h-[48px] relative shrink-0 w-full" data-name="Table Cell">
                                              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                              <div className="flex flex-row items-center size-full">
                                                <div className="content-stretch flex items-center p-[8px] relative size-full">
                                                  <div className="relative shrink-0" data-name="Number">
                                                    <div className="content-stretch flex flex-col items-start relative">
                                                      <div className="relative shrink-0" data-name="Input">
                                                        <div className="content-stretch flex flex-col items-start relative">
                                                          <div className="relative shrink-0" data-name="_input-small">
                                                            <div className="content-stretch flex flex-col gap-[8px] items-start relative">
                                                              <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0" data-name="Input">
                                                                <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                                                  <div className="content-stretch flex items-start p-[8px] relative shrink-0" data-name="Placeholder">
                                                                    <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[13px] tracking-[0.065px] whitespace-nowrap">₹ 1,000</p>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="h-[40px] relative shrink-0 w-full" data-name="Table Cell">
                                              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                              <div className="flex flex-row items-center size-full">
                                                <div className="content-stretch flex items-center p-[8px] relative size-full">
                                                  <div className="relative shrink-0" data-name="Number">
                                                    <div className="flex flex-col justify-center size-full">
                                                      <div className="content-stretch flex flex-col items-start justify-center relative">
                                                        <div className="relative shrink-0" data-name="Input">
                                                          <div className="content-stretch flex flex-col items-start relative">
                                                            <div className="relative shrink-0" data-name="_input-small">
                                                              <div className="content-stretch flex flex-col gap-[8px] items-start relative">
                                                                <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0" data-name="Input">
                                                                  <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                                                    <div className="content-stretch flex items-start p-[8px] relative shrink-0" data-name="Placeholder">
                                                                      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.065px] whitespace-nowrap">₹ 00</p>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.615px] border-solid inset-0 pointer-events-none" />
                                        </div>
                                        <div className="relative shrink-0 w-[116px]" data-name="Column">
                                          <div className="content-stretch flex flex-col items-end overflow-clip relative rounded-[inherit] w-full">
                                            <div className="bg-[#f8fafc] h-[24.61px] relative shrink-0 w-full" data-name="Table Header Cell">
                                              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                              <div className="flex flex-row items-center justify-center size-full">
                                                <div className="content-stretch flex gap-[6.153px] items-center justify-center px-[8px] py-[4px] relative size-full">
                                                  <p className="capitalize font-['Inter:Medium',sans-serif] font-medium leading-[9.844px] not-italic relative shrink-0 text-[#6b7280] text-[10px] tracking-[0.05px] whitespace-nowrap">Taxable Credit</p>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="h-[48px] relative shrink-0 w-full" data-name="Table Cell">
                                              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                              <div className="flex flex-row items-center size-full">
                                                <div className="content-stretch flex items-center p-[8px] relative size-full">
                                                  <div className="relative shrink-0" data-name="Number">
                                                    <div className="content-stretch flex flex-col items-start relative">
                                                      <div className="relative shrink-0" data-name="Input">
                                                        <div className="content-stretch flex flex-col items-start relative">
                                                          <div className="relative shrink-0" data-name="_input-small">
                                                            <div className="content-stretch flex flex-col gap-[8px] items-start relative">
                                                              <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0" data-name="Input">
                                                                <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                                                  <div className="content-stretch flex items-start p-[8px] relative shrink-0" data-name="Placeholder">
                                                                    <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[13px] tracking-[0.065px] whitespace-nowrap">₹ 1,000</p>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="h-[40px] relative shrink-0 w-full" data-name="Table Cell">
                                              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                              <div className="flex flex-row items-center size-full">
                                                <div className="content-stretch flex items-center p-[8px] relative size-full">
                                                  <div className="relative shrink-0" data-name="Number">
                                                    <div className="content-stretch flex flex-col items-start relative">
                                                      <div className="relative shrink-0" data-name="Input">
                                                        <div className="content-stretch flex flex-col items-start relative">
                                                          <div className="relative shrink-0" data-name="_input-small">
                                                            <div className="content-stretch flex flex-col gap-[8px] items-start relative">
                                                              <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0" data-name="Input">
                                                                <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                                                  <div className="content-stretch flex items-start p-[8px] relative shrink-0" data-name="Placeholder">
                                                                    <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.065px] whitespace-nowrap">₹ 00</p>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.615px] border-solid inset-0 pointer-events-none" />
                                        </div>
                                        <div className="relative shrink-0 w-[81px]" data-name="Column">
                                          <div className="content-stretch flex flex-col items-end overflow-clip relative rounded-[inherit] w-full">
                                            <div className="bg-[#f8fafc] h-[24.61px] relative shrink-0 w-full" data-name="Table Header Cell">
                                              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                              <div className="flex flex-row items-center justify-center size-full">
                                                <div className="content-stretch flex gap-[6.153px] items-center justify-center px-[8px] py-[4px] relative size-full">
                                                  <p className="capitalize font-['Inter:Medium',sans-serif] font-medium leading-[9.844px] not-italic relative shrink-0 text-[#6b7280] text-[10px] tracking-[0.05px] whitespace-nowrap">GST %</p>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="h-[48px] relative shrink-0 w-full" data-name="Table Cell">
                                              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                              <div className="flex flex-row items-center size-full">
                                                <div className="content-stretch flex items-center p-[8px] relative size-full">
                                                  <div className="relative shrink-0" data-name="Number">
                                                    <div className="content-stretch flex flex-col items-start relative">
                                                      <div className="relative shrink-0" data-name="Input">
                                                        <div className="content-stretch flex flex-col items-start relative">
                                                          <div className="relative shrink-0" data-name="_input-small">
                                                            <div className="content-stretch flex flex-col gap-[8px] items-start relative">
                                                              <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0" data-name="Input">
                                                                <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                                                  <div className="content-stretch flex items-start p-[8px] relative shrink-0" data-name="Placeholder">
                                                                    <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[13px] tracking-[0.065px] whitespace-nowrap">₹ 1,000</p>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="h-[40px] relative shrink-0 w-full" data-name="Table Cell">
                                              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                              <div className="flex flex-row items-center size-full">
                                                <div className="content-stretch flex items-center p-[8px] relative size-full">
                                                  <div className="relative shrink-0" data-name="Number">
                                                    <div className="content-stretch flex flex-col items-start relative">
                                                      <div className="relative shrink-0" data-name="Input">
                                                        <div className="content-stretch flex flex-col items-start relative">
                                                          <div className="relative shrink-0" data-name="_input-small">
                                                            <div className="content-stretch flex flex-col gap-[8px] items-start relative">
                                                              <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0" data-name="Input">
                                                                <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                                                  <div className="content-stretch flex items-start p-[8px] relative shrink-0" data-name="Placeholder">
                                                                    <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.065px] whitespace-nowrap">₹ 00</p>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.615px] border-solid inset-0 pointer-events-none" />
                                        </div>
                                        <div className="relative shrink-0 w-[102px]" data-name="Column">
                                          <div className="content-stretch flex flex-col items-end overflow-clip relative rounded-[inherit] w-full">
                                            <div className="bg-[#f8fafc] h-[24.61px] relative shrink-0 w-full" data-name="Table Header Cell">
                                              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                              <div className="flex flex-row items-center justify-center size-full">
                                                <div className="content-stretch flex gap-[6.153px] items-center justify-center px-[8px] py-[4px] relative size-full">
                                                  <p className="capitalize font-['Inter:Medium',sans-serif] font-medium leading-[9.844px] not-italic relative shrink-0 text-[#6b7280] text-[10px] tracking-[0.05px] whitespace-nowrap">CGST Credit</p>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="h-[48px] relative shrink-0 w-full" data-name="Table Cell">
                                              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                              <div className="flex flex-row items-center size-full">
                                                <div className="content-stretch flex items-center p-[8px] relative size-full">
                                                  <div className="relative shrink-0" data-name="Number">
                                                    <div className="content-stretch flex flex-col items-start relative">
                                                      <div className="relative shrink-0" data-name="Input">
                                                        <div className="content-stretch flex flex-col items-start relative">
                                                          <div className="relative shrink-0" data-name="_input-small">
                                                            <div className="content-stretch flex flex-col gap-[8px] items-start relative">
                                                              <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0" data-name="Input">
                                                                <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                                                  <div className="content-stretch flex items-start p-[8px] relative shrink-0" data-name="Placeholder">
                                                                    <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[13px] tracking-[0.065px] whitespace-nowrap">₹ 1,000</p>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="h-[40px] relative shrink-0 w-full" data-name="Table Cell">
                                              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                              <div className="flex flex-row items-center size-full">
                                                <div className="content-stretch flex items-center p-[8px] relative size-full">
                                                  <div className="relative shrink-0" data-name="Number">
                                                    <div className="content-stretch flex flex-col items-start relative">
                                                      <div className="relative shrink-0" data-name="Input">
                                                        <div className="content-stretch flex flex-col items-start relative">
                                                          <div className="relative shrink-0" data-name="_input-small">
                                                            <div className="content-stretch flex flex-col gap-[8px] items-start relative">
                                                              <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0" data-name="Input">
                                                                <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                                                  <div className="content-stretch flex items-start p-[8px] relative shrink-0" data-name="Placeholder">
                                                                    <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.065px] whitespace-nowrap">₹ 00</p>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.615px] border-solid inset-0 pointer-events-none" />
                                        </div>
                                        <div className="relative shrink-0 w-[100px]" data-name="Column">
                                          <div className="content-stretch flex flex-col items-end overflow-clip relative rounded-[inherit] w-full">
                                            <div className="bg-[#f8fafc] h-[24.61px] relative shrink-0 w-full" data-name="Table Header Cell">
                                              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                              <div className="flex flex-row items-center justify-center size-full">
                                                <div className="content-stretch flex gap-[6.153px] items-center justify-center px-[8px] py-[4px] relative size-full">
                                                  <p className="capitalize font-['Inter:Medium',sans-serif] font-medium leading-[9.844px] not-italic relative shrink-0 text-[#6b7280] text-[10px] tracking-[0.05px] whitespace-nowrap">SGST Credit</p>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="h-[48px] relative shrink-0 w-full" data-name="Table Cell">
                                              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                              <div className="flex flex-row items-center size-full">
                                                <div className="content-stretch flex items-center p-[8px] relative size-full">
                                                  <div className="relative shrink-0" data-name="Number">
                                                    <div className="content-stretch flex flex-col items-start relative">
                                                      <div className="relative shrink-0" data-name="Input">
                                                        <div className="content-stretch flex flex-col items-start relative">
                                                          <div className="relative shrink-0" data-name="_input-small">
                                                            <div className="content-stretch flex flex-col gap-[8px] items-start relative">
                                                              <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0" data-name="Input">
                                                                <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                                                  <div className="content-stretch flex items-start p-[8px] relative shrink-0" data-name="Placeholder">
                                                                    <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[13px] tracking-[0.065px] whitespace-nowrap">₹ 1,000</p>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="h-[40px] relative shrink-0 w-full" data-name="Table Cell">
                                              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                              <div className="flex flex-row items-center size-full">
                                                <div className="content-stretch flex items-center p-[8px] relative size-full">
                                                  <div className="relative shrink-0" data-name="Number">
                                                    <div className="content-stretch flex flex-col items-start relative">
                                                      <div className="relative shrink-0" data-name="Input">
                                                        <div className="content-stretch flex flex-col items-start relative">
                                                          <div className="relative shrink-0" data-name="_input-small">
                                                            <div className="content-stretch flex flex-col gap-[8px] items-start relative">
                                                              <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0" data-name="Input">
                                                                <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                                                  <div className="content-stretch flex items-start p-[8px] relative shrink-0" data-name="Placeholder">
                                                                    <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.065px] whitespace-nowrap">₹ 00</p>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.615px] border-solid inset-0 pointer-events-none" />
                                        </div>
                                        <div className="relative shrink-0 w-[95px]" data-name="Column">
                                          <div className="content-stretch flex flex-col items-end overflow-clip relative rounded-[inherit] w-full">
                                            <div className="bg-[#f8fafc] h-[24.61px] relative shrink-0 w-full" data-name="Table Header Cell">
                                              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                              <div className="flex flex-row items-center justify-center size-full">
                                                <div className="content-stretch flex gap-[6.153px] items-center justify-center px-[8px] py-[4px] relative size-full">
                                                  <p className="capitalize font-['Inter:Medium',sans-serif] font-medium leading-[9.844px] not-italic relative shrink-0 text-[#6b7280] text-[10px] tracking-[0.05px] whitespace-nowrap">IGST Credit</p>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="h-[48px] relative shrink-0 w-full" data-name="Table Cell">
                                              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                              <div className="flex flex-row items-center size-full">
                                                <div className="content-stretch flex items-center p-[8px] relative size-full">
                                                  <div className="relative shrink-0" data-name="Number">
                                                    <div className="content-stretch flex flex-col items-start relative">
                                                      <div className="relative shrink-0" data-name="Input">
                                                        <div className="content-stretch flex flex-col items-start relative">
                                                          <div className="relative shrink-0" data-name="_input-small">
                                                            <div className="content-stretch flex flex-col gap-[8px] items-start relative">
                                                              <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0" data-name="Input">
                                                                <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                                                  <div className="content-stretch flex items-start p-[8px] relative shrink-0" data-name="Placeholder">
                                                                    <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[13px] tracking-[0.065px] whitespace-nowrap">₹ 1,000</p>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="h-[40px] relative shrink-0 w-full" data-name="Table Cell">
                                              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                              <div className="flex flex-row items-center size-full">
                                                <div className="content-stretch flex items-center p-[8px] relative size-full">
                                                  <div className="relative shrink-0" data-name="Number">
                                                    <div className="content-stretch flex flex-col items-start relative">
                                                      <div className="relative shrink-0" data-name="Input">
                                                        <div className="content-stretch flex flex-col items-start relative">
                                                          <div className="relative shrink-0" data-name="_input-small">
                                                            <div className="content-stretch flex flex-col gap-[8px] items-start relative">
                                                              <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0" data-name="Input">
                                                                <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                                                  <div className="content-stretch flex items-start p-[8px] relative shrink-0" data-name="Placeholder">
                                                                    <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.065px] whitespace-nowrap">₹ 00</p>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.615px] border-solid inset-0 pointer-events-none" />
                                        </div>
                                        <div className="relative shrink-0 w-[108px]" data-name="Column">
                                          <div className="content-stretch flex flex-col items-end overflow-clip relative rounded-[inherit] w-full">
                                            <div className="bg-[#f8fafc] h-[24.61px] relative shrink-0 w-full" data-name="Table Header Cell">
                                              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                              <div className="flex flex-row items-center justify-center size-full">
                                                <div className="content-stretch flex gap-[6.153px] items-center justify-center px-[8px] py-[4px] relative size-full">
                                                  <p className="capitalize font-['Inter:Medium',sans-serif] font-medium leading-[9.844px] not-italic relative shrink-0 text-[#6b7280] text-[10px] tracking-[0.05px] whitespace-nowrap">Total Amount</p>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="h-[48px] relative shrink-0 w-full" data-name="Table Cell">
                                              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                              <div className="flex flex-row items-center size-full">
                                                <div className="content-stretch flex items-center p-[8px] relative size-full">
                                                  <div className="relative shrink-0" data-name="Number">
                                                    <div className="content-stretch flex flex-col items-start relative">
                                                      <div className="relative shrink-0" data-name="Input">
                                                        <div className="content-stretch flex flex-col items-start relative">
                                                          <div className="relative shrink-0" data-name="_input-small">
                                                            <div className="content-stretch flex flex-col gap-[8px] items-start relative">
                                                              <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0" data-name="Input">
                                                                <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                                                  <div className="content-stretch flex items-start p-[8px] relative shrink-0" data-name="Placeholder">
                                                                    <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[13px] tracking-[0.065px] whitespace-nowrap">₹ 1,000</p>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="h-[40px] relative shrink-0 w-full" data-name="Table Cell">
                                              <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                              <div className="flex flex-row items-center size-full">
                                                <div className="content-stretch flex items-center p-[8px] relative size-full">
                                                  <div className="relative shrink-0" data-name="Number">
                                                    <div className="content-stretch flex flex-col items-start relative">
                                                      <div className="relative shrink-0" data-name="Input">
                                                        <div className="content-stretch flex flex-col items-start relative">
                                                          <div className="relative shrink-0" data-name="_input-small">
                                                            <div className="content-stretch flex flex-col gap-[8px] items-start relative">
                                                              <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0" data-name="Input">
                                                                <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                                                  <div className="content-stretch flex items-start p-[8px] relative shrink-0" data-name="Placeholder">
                                                                    <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.065px] whitespace-nowrap">₹ 00</p>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.615px] border-solid inset-0 pointer-events-none" />
                                        </div>
                                        <div className="content-stretch flex flex-col items-end overflow-clip relative shrink-0 w-[92px]" data-name="Column">
                                          <div className="bg-[#f8fafc] h-[24.61px] relative shrink-0 w-full" data-name="Table Header Cell">
                                            <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                            <div className="flex flex-row items-center justify-center size-full">
                                              <div className="content-stretch flex gap-[6.153px] items-center justify-center p-[8px] relative size-full">
                                                <p className="capitalize font-['Inter:Medium',sans-serif] font-medium leading-[9.844px] not-italic relative shrink-0 text-[#6b7280] text-[10px] tracking-[0.05px] whitespace-nowrap">Notes / Ref</p>
                                              </div>
                                            </div>
                                          </div>
                                          <div className="h-[48px] relative shrink-0 w-full" data-name="Table Cell">
                                            <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                            <div className="flex flex-row items-center size-full">
                                              <div className="content-stretch flex items-center p-[8px] relative size-full">
                                                <div className="relative shrink-0" data-name="Number">
                                                  <div className="content-stretch flex flex-col items-start relative">
                                                    <div className="relative shrink-0" data-name="Input">
                                                      <div className="content-stretch flex flex-col items-start relative">
                                                        <div className="relative shrink-0" data-name="_input-small">
                                                          <div className="content-stretch flex flex-col gap-[8px] items-start relative">
                                                            <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0" data-name="Input">
                                                              <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                                                <div className="content-stretch flex items-start p-[8px] relative shrink-0" data-name="Placeholder">
                                                                  <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[13px] tracking-[0.065px] whitespace-nowrap">₹ 2,000</p>
                                                                </div>
                                                              </div>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div className="h-[40px] relative shrink-0 w-full" data-name="Table Cell">
                                            <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                            <div className="flex flex-row items-center size-full">
                                              <div className="content-stretch flex items-center p-[8px] relative size-full">
                                                <div className="relative shrink-0" data-name="Number">
                                                  <div className="content-stretch flex flex-col items-start relative">
                                                    <div className="relative shrink-0" data-name="Input">
                                                      <div className="content-stretch flex flex-col items-start relative">
                                                        <div className="relative shrink-0" data-name="_input-small">
                                                          <div className="content-stretch flex flex-col gap-[8px] items-start relative">
                                                            <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[8px] shrink-0" data-name="Input">
                                                              <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                                                <div className="content-stretch flex items-start p-[8px] relative shrink-0" data-name="Placeholder">
                                                                  <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.065px] whitespace-nowrap">₹ 00</p>
                                                                </div>
                                                              </div>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="content-stretch flex flex-col items-end overflow-clip relative self-stretch shrink-0" data-name="Column">
                                          <div className="bg-[#f8fafc] h-[24.61px] relative shrink-0 w-full" data-name="Table Header Cell">
                                            <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                            <div className="flex flex-row items-center justify-end size-full">
                                              <div className="content-stretch flex gap-[6.153px] items-center justify-end px-[8px] py-[4px] size-full" />
                                            </div>
                                          </div>
                                          <div className="content-stretch flex gap-[6.153px] h-[48px] items-center pr-[8px] py-[8px] relative shrink-0" data-name="Table Cell">
                                            <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="trash-2">
                                              <div className="absolute bottom-3/4 left-[12.5%] right-[12.5%] top-1/4" data-name="Vector">
                                                <div className="absolute inset-[-0.5px_-4.17%]">
                                                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 1">
                                                    <path d="M0.5 0.5H12.5" id="Vector" stroke="var(--stroke-0, #4B5563)" strokeLinecap="round" strokeLinejoin="round" />
                                                  </svg>
                                                </div>
                                              </div>
                                              <div className="absolute bottom-[8.33%] left-[20.83%] right-[20.83%] top-1/4" data-name="Vector">
                                                <div className="absolute inset-[-4.69%_-5.36%]">
                                                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.3333 11.6667">
                                                    <path d={svgPaths.p231cd480} id="Vector" stroke="var(--stroke-0, #4B5563)" strokeLinecap="round" strokeLinejoin="round" />
                                                  </svg>
                                                </div>
                                              </div>
                                              <div className="absolute bottom-3/4 left-[33.33%] right-[33.33%] top-[8.33%]" data-name="Vector">
                                                <div className="absolute inset-[-18.75%_-9.37%]">
                                                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.33333 3.66667">
                                                    <path d={svgPaths.p35ecea80} id="Vector" stroke="var(--stroke-0, #4B5563)" strokeLinecap="round" strokeLinejoin="round" />
                                                  </svg>
                                                </div>
                                              </div>
                                              <div className="absolute inset-[45.83%_58.33%_29.17%_41.67%]" data-name="Vector">
                                                <div className="absolute inset-[-12.5%_-0.5px]">
                                                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 5">
                                                    <path d="M0.5 0.5V4.5" id="Vector" stroke="var(--stroke-0, #4B5563)" strokeLinecap="round" strokeLinejoin="round" />
                                                  </svg>
                                                </div>
                                              </div>
                                              <div className="absolute inset-[45.83%_41.67%_29.17%_58.33%]" data-name="Vector">
                                                <div className="absolute inset-[-12.5%_-0.5px]">
                                                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 5">
                                                    <path d="M0.5 0.5V4.5" id="Vector" stroke="var(--stroke-0, #4B5563)" strokeLinecap="round" strokeLinejoin="round" />
                                                  </svg>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div className="content-stretch flex h-[40px] items-center pr-[8px] py-[8px] relative shrink-0" data-name="Table Cell">
                                            <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.615px] border-solid inset-0 pointer-events-none" />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[1.016px] border-solid inset-0 pointer-events-none rounded-[4px]" />
                                  </div>
                                  <div className="flex h-[14px] items-center justify-center relative shrink-0 w-[392px]" style={{ "--transform-inner-width": "1181", "--transform-inner-height": "0" } as React.CSSProperties}>
                                    <div className="-rotate-90 flex-none">
                                      <div className="content-stretch flex isolate items-start p-[4px] relative" data-name="Scrollbar">
                                        <div className="bg-[#e5e7eb] h-[384px] rounded-[999px] shrink-0 w-[6px] z-[1]" data-name="Bar" />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="relative shrink-0" data-name="Button">
                              <div className="content-stretch flex items-start relative">
                                <div className="bg-white relative rounded-[8px] shrink-0" data-name="_button-small">
                                  <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                                    <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[10px] relative">
                                      <div className="overflow-clip relative shrink-0 size-[14px]" data-name="plus">
                                        <div className="absolute bottom-1/2 left-[20.83%] right-[20.83%] top-1/2" data-name="Vector">
                                          <div className="absolute inset-[-0.5px_-6.12%]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.16667 1">
                                              <path d="M0.5 0.5H8.66667" id="Vector" stroke="var(--stroke-0, #1F2937)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                        <div className="absolute bottom-[20.83%] left-1/2 right-1/2 top-[20.83%]" data-name="Vector">
                                          <div className="absolute inset-[-6.12%_-0.5px]">
                                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 9.16667">
                                              <path d="M0.5 0.5V8.66667" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[12px] text-center tracking-[0.06px] whitespace-nowrap">Add Item</p>
                                    </div>
                                  </div>
                                  <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
                                </div>
                              </div>
                            </div>
                            <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Total">
                              <div className="content-stretch flex flex-col gap-[6px] items-end py-[7.04px] relative rounded-[7.04px] shrink-0 w-full">
                                <div className="content-stretch flex gap-[4px] items-end justify-end relative shrink-0 w-full">
                                  <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0">
                                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[193.6px]">
                                      <div className="content-stretch flex items-center relative shrink-0">
                                        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[14.08px] not-italic relative shrink-0 text-[#363637] text-[9.9px] tracking-[0.0495px] whitespace-nowrap">{`Total Taxable Value `}</p>
                                      </div>
                                      <div className="content-stretch flex items-center relative shrink-0">
                                        <p className="font-['Inter:Semi_Bold','Noto_Sans:SemiBold',sans-serif] font-semibold leading-[14.08px] not-italic relative shrink-0 text-[#363637] text-[9.9px] tracking-[0.0495px] whitespace-nowrap">{`₹3,500.00 `}</p>
                                      </div>
                                    </div>
                                    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0">
                                      <div className="content-stretch flex items-center justify-between relative shrink-0 w-[193.6px]">
                                        <div className="content-stretch flex items-center relative shrink-0">
                                          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[14.08px] not-italic relative shrink-0 text-[#6b7280] text-[9.9px] tracking-[0.0495px] whitespace-nowrap">{`Total CGST `}</p>
                                        </div>
                                        <div className="content-stretch flex items-center relative shrink-0">
                                          <p className="font-['Inter:Semi_Bold','Noto_Sans:SemiBold',sans-serif] font-semibold leading-[14.08px] not-italic relative shrink-0 text-[#6b7280] text-[9.9px] tracking-[0.0495px] whitespace-nowrap">{`₹315.00 `}</p>
                                        </div>
                                      </div>
                                      <div className="content-stretch flex items-center justify-between relative shrink-0 w-[193.6px]">
                                        <div className="content-stretch flex items-center relative shrink-0">
                                          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[14.08px] not-italic relative shrink-0 text-[#6b7280] text-[9.9px] tracking-[0.0495px] whitespace-nowrap">{`Total SGST `}</p>
                                        </div>
                                        <div className="content-stretch flex items-center relative shrink-0">
                                          <p className="font-['Inter:Semi_Bold','Noto_Sans:SemiBold',sans-serif] font-semibold leading-[14.08px] not-italic relative shrink-0 text-[#6b7280] text-[9.9px] tracking-[0.0495px] whitespace-nowrap">{`₹315.00 `}</p>
                                        </div>
                                      </div>
                                      <div className="content-stretch flex items-center justify-between relative shrink-0 w-[193.6px]">
                                        <div className="content-stretch flex items-center relative shrink-0">
                                          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[14.08px] not-italic relative shrink-0 text-[#6b7280] text-[9.9px] tracking-[0.0495px] whitespace-nowrap">{`Total IGST `}</p>
                                        </div>
                                        <div className="content-stretch flex items-center relative shrink-0">
                                          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[14.08px] not-italic relative shrink-0 text-[#6b7280] text-[9.9px] tracking-[0.0495px] whitespace-nowrap">-</p>
                                        </div>
                                      </div>
                                      <div className="content-stretch flex items-center justify-between relative shrink-0 w-[193.6px]">
                                        <div className="content-stretch flex items-center relative shrink-0">
                                          <p className="font-['Inter:Semi_Bold','Noto_Sans:SemiBold',sans-serif] font-semibold leading-[14.08px] not-italic relative shrink-0 text-[#6b7280] text-[9.9px] tracking-[0.0495px] whitespace-nowrap">{`Round-off `}</p>
                                        </div>
                                        <div className="content-stretch flex items-center relative shrink-0">
                                          <p className="font-['Inter:Semi_Bold','Noto_Sans:SemiBold',sans-serif] font-semibold leading-[14.08px] not-italic relative shrink-0 text-[#1f2937] text-[9.9px] tracking-[0.0495px] whitespace-nowrap">{`₹0.00 `}</p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="h-px relative shrink-0 w-full">
                                  <div aria-hidden="true" className="absolute border-b-[0.55px] border-black border-solid inset-0 pointer-events-none" />
                                </div>
                                <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-[211px]">
                                  <div className="content-stretch flex items-center relative shrink-0">
                                    <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[14.08px] not-italic relative shrink-0 text-[#363637] text-[12px] tracking-[0.06px] whitespace-nowrap">Total Credit Note Value :</p>
                                  </div>
                                  <div className="content-stretch flex items-center relative shrink-0">
                                    <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[14.08px] not-italic relative shrink-0 text-[#363637] text-[12px] tracking-[0.06px] whitespace-nowrap">₹4,130.00</p>
                                  </div>
                                </div>
                                <p className="font-['Inter:Regular',sans-serif] font-normal leading-[14.08px] not-italic relative shrink-0 text-[#363637] text-[10px] text-right tracking-[0.05px] whitespace-nowrap">Amount In words : Four Thousand One Hundred Thirty Only</p>
                              </div>
                            </div>
                            <p className="font-['Inter:Semi_Bold','Noto_Sans:SemiBold',sans-serif] font-semibold leading-[12.8px] not-italic relative shrink-0 text-[#6b7280] text-[12px] tracking-[0.06px] whitespace-nowrap">{`NOTE: Amounts above are credit values (they reduce the invoice value/tax to that extent). `}</p>
                          </div>
                          <div className="content-stretch flex flex-col gap-[16px] items-start pt-[8px] relative shrink-0 w-[650px]">
                            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
                              <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] min-w-full not-italic relative shrink-0 text-[#1f2937] text-[14px] tracking-[0.07px] w-[min-content]">Apply this credit as :</p>
                              <div className="content-stretch flex gap-[44px] items-center relative shrink-0">
                                <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Label">
                                  <CheckIcon className="relative rounded-[4px] shrink-0 size-[14px]" />
                                  <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[12px] tracking-[0.06px] whitespace-nowrap">Adjust in next invoice</p>
                                </div>
                                <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Label">
                                  <CheckIcon className="relative rounded-[4px] shrink-0 size-[14px]" />
                                  <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[12px] tracking-[0.06px] whitespace-nowrap">Refund</p>
                                </div>
                                <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Label">
                                  <CheckIcon className="relative rounded-[4px] shrink-0 size-[14px]" />
                                  <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[12px] tracking-[0.06px] whitespace-nowrap">Other :</p>
                                  <div className="relative shrink-0 w-[280px]" data-name="_input-small">
                                    <div className="content-stretch flex flex-col gap-[8px] items-start relative w-full">
                                      <div className="bg-white relative shrink-0 w-full" data-name="Input">
                                        <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit] w-full">
                                          <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Content">
                                            <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Placeholder">
                                              <div className="content-stretch flex items-start p-[8px] relative w-full">
                                                <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-h-px min-w-px not-italic relative text-[#1f2937] text-[13px] tracking-[0.065px]">{` `}</p>
                                              </div>
                                            </div>
                                          </div>
                                          <div className="content-stretch flex gap-[8px] items-center p-[8px] relative shrink-0" data-name="Trailing">
                                            <div className="overflow-clip relative shrink-0 size-[14px]" data-name="pencil-line">
                                              <div className="absolute bottom-[16.67%] left-1/2 right-[12.5%] top-[83.33%]" data-name="Vector">
                                                <div className="absolute inset-[-0.5px_-9.52%]">
                                                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.25 1">
                                                    <path d="M0.5 0.5H5.75" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                                  </svg>
                                                </div>
                                              </div>
                                              <div className="absolute inset-[11.99%_16.16%_16.67%_12.5%]" data-name="Vector">
                                                <div className="absolute inset-[-5.01%]">
                                                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.9874 10.9874">
                                                    <path d={svgPaths.p1021d700} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                                  </svg>
                                                </div>
                                              </div>
                                              <div className="absolute bottom-[66.67%] left-[62.5%] right-1/4 top-[20.83%]" data-name="Vector">
                                                <div className="absolute inset-[-28.57%]">
                                                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.75 2.75">
                                                    <path d="M0.5 0.5L2.25 2.25" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                                  </svg>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                        <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="content-stretch flex flex-col h-[51px] items-start relative shrink-0 w-full">
                              <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
                                <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] min-w-full not-italic relative shrink-0 text-[#1f2937] text-[14px] tracking-[0.07px] w-[min-content]">References / Remarks</p>
                                <div className="relative shrink-0 w-full" data-name="Input">
                                  <div className="content-stretch flex flex-col items-start relative w-full">
                                    <div className="relative shrink-0 w-full" data-name="_input-small">
                                      <div className="content-stretch flex flex-col gap-[8px] items-start relative w-full">
                                        <div className="bg-white relative shrink-0 w-full" data-name="Input">
                                          <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit] w-full">
                                            <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Content">
                                              <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Placeholder">
                                                <div className="content-stretch flex items-start px-[8px] py-[4px] relative w-full">
                                                  <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-h-px min-w-px not-italic relative text-[#1f2937] text-[13px] tracking-[0.065px]">Rate difference adjustment as per agreement dated 10-Feb-2026</p>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="relative self-stretch shrink-0" data-name="Trailing">
                                              <div className="flex flex-row items-center size-full">
                                                <div className="content-stretch flex gap-[8px] h-full items-center p-[8px] relative">
                                                  <div className="overflow-clip relative shrink-0 size-[14px]" data-name="pencil-line">
                                                    <div className="absolute bottom-[16.67%] left-1/2 right-[12.5%] top-[83.33%]" data-name="Vector">
                                                      <div className="absolute inset-[-0.5px_-9.52%]">
                                                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.25 1">
                                                          <path d="M0.5 0.5H5.75" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                                        </svg>
                                                      </div>
                                                    </div>
                                                    <div className="absolute inset-[11.99%_16.16%_16.67%_12.5%]" data-name="Vector">
                                                      <div className="absolute inset-[-5.01%]">
                                                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.9874 10.9874">
                                                          <path d={svgPaths.p1021d700} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                                        </svg>
                                                      </div>
                                                    </div>
                                                    <div className="absolute bottom-[66.67%] left-[62.5%] right-1/4 top-[20.83%]" data-name="Vector">
                                                      <div className="absolute inset-[-28.57%]">
                                                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.75 2.75">
                                                          <path d="M0.5 0.5L2.25 2.25" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" />
                                                        </svg>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="relative rounded-[6px] shrink-0 w-full">
                            <div className="content-stretch flex flex-col gap-[4px] items-start p-[8px] relative w-full">
                              <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#1f2937] text-[14px] tracking-[0.07px] whitespace-nowrap">Declaration</p>
                              <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full">
                                <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#6b7280] text-[12px] tracking-[0.06px] w-full">This credit note is issued against the original invoice referenced above and reduces the taxable value/tax liability to the extent shown.</p>
                              </div>
                            </div>
                          </div>
                          <div className="bg-white content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Component 47">
                            <div className="content-stretch flex items-start justify-between relative shrink-0 w-[650px]">
                              <div className="content-stretch flex flex-col items-start relative shrink-0">
                                <div className="content-stretch flex flex-col items-start relative shrink-0">
                                  <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[14.08px] not-italic relative shrink-0 text-[#363637] text-[12px] tracking-[0.06px] w-[63px]">Buyer</p>
                                </div>
                                <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Input">
                                  <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-name="_input-small">
                                    <div className="bg-white content-stretch flex items-center overflow-clip relative shrink-0" data-name="Input">
                                      <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                        <div className="content-stretch flex items-start py-[5px] relative shrink-0" data-name="Placeholder">
                                          <p className="font-['Inter:Medium','Noto_Sans:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[10px] tracking-[0.05px] whitespace-nowrap">{`Aiyug Beyondtax Pvt Ltd `}</p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="content-stretch flex flex-col items-end justify-center relative shrink-0">
                                <div className="content-stretch flex flex-col items-start relative shrink-0">
                                  <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[14.08px] not-italic relative shrink-0 text-[#363637] text-[12px] text-right tracking-[0.06px] w-[63px]">Recipient</p>
                                </div>
                                <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Input">
                                  <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-name="_input-small">
                                    <div className="bg-white content-stretch flex items-center overflow-clip relative shrink-0" data-name="Input">
                                      <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                        <div className="content-stretch flex items-start px-[4px] py-[5px] relative shrink-0" data-name="Placeholder">
                                          <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#1f2937] text-[10px] tracking-[0.05px] whitespace-nowrap">Vibrant Infrastructure</p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
                              <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
                                <div className="content-stretch flex items-center justify-center p-[9.6px] relative rounded-[5.12px] shrink-0 w-[193px]">
                                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start justify-center min-h-px min-w-px relative">
                                    <div className="h-[39.694px] relative shrink-0 w-[56.515px]">
                                      <div className="absolute h-[39.694px] left-0 top-0 w-[56.515px]">
                                        <div className="absolute inset-[-1.21%_-0.85%]">
                                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 57.4753 40.6538">
                                            <g id="Group 35925">
                                              <path d={svgPaths.p11d2f500} id="Vector 438" stroke="var(--stroke-0, #363637)" strokeLinecap="round" strokeWidth="0.96" />
                                              <path d={svgPaths.p13424340} id="Vector 439" stroke="var(--stroke-0, #363637)" strokeLinecap="round" strokeWidth="0.96" />
                                              <path d={svgPaths.p3f950300} id="Vector 441" stroke="var(--stroke-0, #363637)" strokeLinecap="round" strokeWidth="0.96" />
                                              <path d={svgPaths.p8884f80} id="Vector 442" stroke="var(--stroke-0, #363637)" strokeLinecap="round" strokeWidth="0.96" />
                                              <path d={svgPaths.p1fab2f00} id="Vector 443" stroke="var(--stroke-0, #363637)" strokeLinecap="round" strokeWidth="0.96" />
                                            </g>
                                          </svg>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="content-stretch flex flex-col gap-[2px] items-start not-italic relative shrink-0 w-full">
                                      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[10.24px] relative shrink-0 text-[#6b7280] text-[10px] tracking-[0.05px] w-full">Authorised Signatory</p>
                                      <div className="content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium items-start relative shrink-0 text-[#1f2937] w-full">
                                        <p className="leading-[16px] relative shrink-0 text-[12px] tracking-[0.06px] w-full">Achanta Rama Krishna Rao</p>
                                        <p className="leading-[normal] relative shrink-0 text-[10px] tracking-[0.05px] w-full">Managing Director</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Input">
                                <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-name="_input-small">
                                  <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="Input">
                                    <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
                                      <div className="content-stretch flex items-start px-[4px] py-[5px] relative shrink-0" data-name="Placeholder">
                                        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#ef4444] text-[12px] tracking-[0.06px] whitespace-nowrap">Signature Pending</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-[#111827] content-stretch flex flex-col gap-[4px] items-start left-[1198px] px-[10px] py-[8px] rounded-[4px] top-[60px]" data-name="_tooltip">
                <div className="content-stretch flex items-center relative shrink-0">
                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-white tracking-[0.07px] w-[167px]">Click to add or manage invoice blocks</p>
                </div>
                <div className="-translate-y-1/2 absolute flex h-[24px] items-center justify-center right-[-12px] top-1/2 w-[18px]" style={{ "--transform-inner-width": "1181", "--transform-inner-height": "21" } as React.CSSProperties}>
                  <div className="flex-none rotate-90">
                    <div className="h-[18px] relative w-[24px]" data-name="Right Beak">
                      <div className="absolute bottom-1/4 left-[10.99%] right-[10.99%] top-[3.55%]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.7247 12.8606">
                          <path d={svgPaths.p16186600} fill="var(--fill-0, #111827)" id="Right Beak" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <EditPane className="cursor-pointer h-[1546px] relative shrink-0 w-[40px]" />
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute h-[80px] left-1/2 overflow-clip top-0 w-[1440px]" data-name="Browser & URL Controls">
        <div className="absolute h-[38px] left-0 right-0 top-[42px]" data-name="Toolbar - URL Controls">
          <div className="absolute h-[38px] left-0 overflow-clip right-0 top-0" data-name="Toolbar - URL Controls">
            <div className="absolute bg-white inset-0" data-name="URL Controls BG">
              <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-1px_0px_0px_#dadce0]" />
            </div>
            <div className="-translate-y-1/2 absolute h-[22px] overflow-clip right-[14px] top-1/2 w-[51px]" data-name="Right Locked Icons">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute left-[calc(50%+17.5px)] size-[16px] top-1/2" data-name="Icon - More">
                <div className="absolute inset-[12.5%_39.58%_12.5%_41.67%]" data-name="Container">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 12">
                    <path clipRule="evenodd" d={svgPaths.p14f14780} fill="var(--fill-0, #5F6368)" fillRule="evenodd" id="Container" />
                  </svg>
                </div>
              </div>
              <div className="-translate-x-1/2 -translate-y-1/2 absolute left-[calc(50%-14.5px)] size-[22px] top-1/2" data-name="Image - User Profile">
                <img alt="" className="absolute block max-w-none size-full" height="22" src={imgImageUserProfile} width="22" />
              </div>
            </div>
            <div className="-translate-y-1/2 absolute h-[28px] left-[134px] overflow-clip right-[81px] top-1/2" data-name="URL Bar">
              <div className="-translate-y-1/2 absolute bg-[#f1f3f4] h-[28px] left-0 right-0 rounded-[14px] top-1/2" data-name="URL Fill BG" />
              <div className="-translate-y-1/2 absolute right-[10px] size-[16px] top-1/2" data-name="Icon - Favorite">
                <div className="absolute inset-[12.5%_12.5%_15.79%_12.5%]" data-name="Container">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 11.4735">
                    <path clipRule="evenodd" d={svgPaths.p1c0c800} fill="var(--fill-0, #5F6368)" fillRule="evenodd" id="Container" />
                  </svg>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute h-[16px] left-[33px] top-1/2 w-[165px]" data-name="URL Text">
                <div className="absolute content-stretch flex font-['Roboto:Regular',sans-serif] font-normal items-center leading-[0] left-0 text-[14px] top-0 tracking-[0.25px] whitespace-nowrap" data-name="URL Text">
                  <div className="flex flex-col justify-center relative shrink-0 text-[#202124]" style={{ fontVariationSettings: "'wdth' 100" }}>
                    <p className="leading-[normal]">beyondtax.co</p>
                  </div>
                  <div className="flex flex-col justify-center relative shrink-0 text-[#696a6c]" style={{ fontVariationSettings: "'wdth' 100" }}>
                    <p className="leading-[normal]">/pagename</p>
                  </div>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute left-[11px] size-[12px] top-1/2" data-name="Icon - Secure">
                <div className="absolute inset-[4.17%_16.67%_8.33%_16.67%]" data-name="Container">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 10.5">
                    <path clipRule="evenodd" d={svgPaths.p282cce80} fill="var(--fill-0, #5F6368)" fillRule="evenodd" id="Container" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="-translate-y-1/2 absolute h-[16px] left-[12px] overflow-clip top-1/2 w-[109px]" data-name="Left Locked Icons">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute left-[calc(50%+46.5px)] size-[16px] top-1/2" data-name="Icon - Home">
                <div className="absolute inset-[12.51%_12.49%_12.5%_12.49%]" data-name="Container">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0028 11.9956">
                    <path d={svgPaths.p1b93bf80} fill="var(--fill-0, #5F6368)" id="Container" />
                  </svg>
                </div>
              </div>
              <div className="-translate-x-1/2 -translate-y-1/2 absolute left-[calc(50%+15.5px)] size-[16px] top-1/2" data-name="Icon - Refresh">
                <div className="absolute inset-[12.5%_12.51%_12.51%_12.5%]" data-name="Container">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.9979 11.9979">
                    <path clipRule="evenodd" d={svgPaths.p279d5500} fill="var(--fill-0, #5F6368)" fillRule="evenodd" id="Container" />
                  </svg>
                </div>
              </div>
              <div className="-translate-x-1/2 -translate-y-1/2 absolute left-[calc(50%-15.5px)] size-[16px] top-1/2" data-name="Icon - Forward">
                <div className="absolute inset-[12.5%_12.5%_14.41%_12.5%]" data-name="Container">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 11.6939">
                    <path clipRule="evenodd" d={svgPaths.p30cd2600} fill="var(--fill-0, #BABCBE)" fillRule="evenodd" id="Container" />
                  </svg>
                </div>
              </div>
              <div className="-translate-x-1/2 -translate-y-1/2 absolute left-[calc(50%-46.5px)] size-[16px] top-1/2" data-name="Icon - Back">
                <div className="absolute inset-[12.5%_12.5%_14.46%_12.5%]" data-name="Container">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 11.6862">
                    <path clipRule="evenodd" d={svgPaths.p1e65ce00} fill="var(--fill-0, #5F6368)" fillRule="evenodd" id="Container" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute inset-[0_0_47.5%_0]" data-name="Toolbar - Browser Controls">
          <div className="absolute inset-0 overflow-clip" data-name="Broswer Control Bar">
            <div className="absolute bg-[#dee1e6] inset-0 rounded-tl-[8px] rounded-tr-[8px]" data-name="Broswer Control Bar BG" />
            <div className="-translate-y-1/2 absolute h-[34px] left-[72px] top-[calc(50%+4px)] w-[167px]" data-name="Tab & Plus">
              <div className="-translate-y-1/2 absolute h-[34px] left-[8px] top-1/2 w-[131px]" data-name="Browser Tab / With Plus">
                <div className="absolute content-stretch flex gap-[8px] items-center left-[-6px] top-0" data-name="Tab">
                  <div className="content-stretch flex items-start relative shrink-0" data-name="Tab">
                    <div className="h-[8px] relative shrink-0 w-[6px]" data-name="Curve L">
                      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 8">
                        <path clipRule="evenodd" d={svgPaths.p2ea0ec00} fill="var(--fill-0, white)" fillRule="evenodd" id="Curve L" />
                      </svg>
                    </div>
                    <div className="bg-white content-stretch flex gap-[9px] items-center overflow-clip p-[8px] relative rounded-tl-[8px] rounded-tr-[8px] shrink-0" data-name="Favicon, Text, & Icons">
                      <div className="relative shrink-0 size-[16px]" data-name="Favicon">
                        <div className="absolute h-[14.46px] left-[0.59px] top-[0.82px] w-[14.687px]" data-name="Favicon">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.6867 14.4602">
                            <g id="Favicon">
                              <g id="Favicon_2">
                                <g id="Favicon_3">
                                  <path d={svgPaths.p878af00} fill="var(--fill-0, #EA580C)" id="Union" />
                                </g>
                                <path d={svgPaths.p33d3fd00} fill="var(--fill-0, #EA580C)" id="Subtract" />
                              </g>
                              <path d={svgPaths.p1ec67680} fill="var(--fill-0, #272727)" id="Ellipse 9" />
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#494c4f] text-[12px] tracking-[0.2px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
                        <p className="leading-[normal]">Page - Beyondtax</p>
                      </div>
                      <div className="relative shrink-0 size-[18px]" data-name="Icon - Close">
                        <div className="absolute inset-[29.17%]" data-name="Container">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.5 7.5">
                            <path clipRule="evenodd" d={svgPaths.p1164c000} fill="var(--fill-0, #3C4043)" fillRule="evenodd" id="Container" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-center relative shrink-0">
                      <div className="-scale-y-100 flex-none rotate-180">
                        <div className="h-[8px] relative w-[6px]" data-name="Curve R">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 8">
                            <path clipRule="evenodd" d={svgPaths.p2ea0ec00} fill="var(--fill-0, white)" fillRule="evenodd" id="Curve R" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="relative shrink-0 size-[20px]" data-name="Icon - Plus">
                    <div className="absolute inset-[16.67%]" data-name="Icon - New Tab">
                      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                        <path clipRule="evenodd" d={svgPaths.p369d7700} fill="var(--fill-0, #3C4043)" fillRule="evenodd" id="Icon - New Tab" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="-translate-y-1/2 absolute h-[12px] left-[13px] top-[calc(50%+0.5px)] w-[52px]" data-name="Browser Controls">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 52 12">
                <g clipPath="url(#clip0_2_66310)" id="Browser Controls">
                  <circle cx="46" cy="6" fill="var(--fill-0, #27CA40)" id="Option - Expand" r="5.75" stroke="var(--stroke-0, #3EAF3F)" strokeWidth="0.5" />
                  <circle cx="26" cy="6" fill="var(--fill-0, #FFC130)" id="Option - Minimize" r="5.75" stroke="var(--stroke-0, #E1A325)" strokeWidth="0.5" />
                  <circle cx="6" cy="6" fill="var(--fill-0, #FF6058)" id="Option - Close" r="5.75" stroke="var(--stroke-0, #E14942)" strokeWidth="0.5" />
                </g>
                <defs>
                  <clipPath id="clip0_2_66310">
                    <rect fill="white" height="12" width="52" />
                  </clipPath>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}