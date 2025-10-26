export enum ACTION_TYPE {
    SINGLE = "SINGLE",
    COMBINE = "COMBINATION",
    CONDITION = "CONDITION"
  }
  
  export enum OPERATOR {
    OR = "OR",
    AND = "AND"
  }
  
  export interface Action {
      action?: 'type' | 'click' | string; // Allow specific actions or extend for others
      cssSelector?: string; // Optional, required for most actions but may vary
      selector?: string; // Optional, required for most actions but may vary
      index?: number | null; // In case of multiple elements
      value?: string; // Optional, used for actions like 'type text input'
      type: string,
      options?: any[],
      operator?: OPERATOR,
      conditions?: any[],
      actions?: any[],
      styles?: IStyleCss,
      customCode?: string,
      description: string
  }
  
  export interface ITestCase {
      testcase: string;
      actions: Action[];
      project?: string;
  }

  export interface IStyleCss {
    color?: string;        // e.g., 'cyan' or 'rgb(0, 255, 255)'
    "font-size"?: string;     // e.g., '18px'
    "font-family"?: string;   // e.g., 'Roboto'
    "font-weight"?: string;
    "background-color"?: string;
}
  
  export const dataTestCase: ITestCase[] = [
      // {
      //     testcase: "Login with tenant_id",
      //     actions: [
      //         {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url" },
      //         {type: ACTION_TYPE.SINGLE, action: "type", cssSelector:'input[type="text"]', selector:"css", index: 0, value: "$tenantId"},
      //         {type: ACTION_TYPE.SINGLE, action: "type", cssSelector:'input[type="text"]', selector:"css", index: 1, value: "$username"},
      //         {type: ACTION_TYPE.SINGLE, action: "type", cssSelector:'input[type="password"]', selector:"css", index: 0, value: "$password"},
      //         {type: ACTION_TYPE.COMBINE, options: [
      //             {type: ACTION_TYPE.SINGLE, action: "click", selector: "css", cssSelector: 'input[value="ログイン"]'},
      //             {type: ACTION_TYPE.SINGLE, action: "click", selector: "css", cssSelector: 'input[value="Login"]'},
      //             {type: ACTION_TYPE.SINGLE, action: "click", selector: "css", cssSelector: 'input[value="login"]'},
      //             {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'ログイン', selector:"login_btn_text"}
      //         ]}
      //     ],
      //     project: "common"
      // },
      // {
      //     testcase: "Login without tenant_id",
      //     actions: [
      //         {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url" },
      //         {type: ACTION_TYPE.SINGLE, action: "type", cssSelector:'input[type="text"]', selector:"css", index: 0, value: "$tenantId"},
      //         {type: ACTION_TYPE.SINGLE, action: "type", cssSelector:'input[type="password"]', selector:"css", index: 0, value: "$password"},
      //         {type: ACTION_TYPE.COMBINE, options: [
      //             {type: ACTION_TYPE.SINGLE, action: "click" selector: "css", cssSelector: 'input[type="submit"][value="ログイン"]'},
      //             {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'ログイン', selector:"login_btn_text"}
      //         ]},
      //     ],
      //     project: "common"
      // }
      // {
      //     testcase: "Open popup multicooker",
      //     actions: [
      //         {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url"},
      //         {type: ACTION_TYPE.SINGLE, action: "type", cssSelector:'input[type="text"]', selector:"css", index: 0, value: "$username"},
      //         {type: ACTION_TYPE.SINGLE, action: "type", cssSelector:'input[type="password"]', selector:"css", index: 0, value: "$password"},
      //         {type: ACTION_TYPE.COMBINE, options: [
      //             {type: ACTION_TYPE.SINGLE, action: "click", selector: "css", cssSelector: 'input[type="submit"][value="ログイン"]'},
      //             {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'ログイン', selector:"login_btn_text"}
      //         ]},
      //         {type: ACTION_TYPE.COMBINE, options: [
      //             // To avoid: element click intercepted
      //             {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'アカウント管理', selector:"parent_element_text"}, 
      //             {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'アカウント管理', selector:"text"}, 
      //         ]},    
      //         {type: ACTION_TYPE.COMBINE, options: [
      //             {type: ACTION_TYPE.SINGLE, action: "click", selector: "contain_text", cssSelector: '新規'},
      //             {type: ACTION_TYPE.SINGLE, action: "click", selector: "xpath", cssSelector: '//input[@value="新規"]'},
      //         ]},
      //         {type: ACTION_TYPE.COMBINE, options: [
      //             // {type: ACTION_TYPE.SINGLE, action: "is_navigate"},
      //             {type: ACTION_TYPE.SINGLE, action: "is_popup_Visible"}
      //         ]}
      //     ],
      //     project: "common"
      // }
  
      // Case 2
      // 削除したいアカウントを選択し、削除を押下	削除のモーダル「選択したアカウントを削除してもよろしいですか」が表示されること
    //   {
    //       testcase: "Check confirm dialog when clicking delete action",
    //       actions: [
    //           {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url"},
    //           {type: ACTION_TYPE.SINGLE, action: "type", cssSelector:'input[type="text"]', selector:"css", index: 0, value: "$username"},
    //           {type: ACTION_TYPE.SINGLE, action: "type", cssSelector:'input[type="password"]', selector:"css", index: 0, value: "$password"},
    //           {type: ACTION_TYPE.COMBINE, options: [
    //               {type: ACTION_TYPE.SINGLE, action: "click", selector: "css", cssSelector: 'input[type="submit"][value="ログイン"]'},
    //               {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'ログイン', selector:"login_btn_text"}
    //           ]},
    //           {type: ACTION_TYPE.COMBINE, options: [
    //               // To avoid: element click intercepted
    //               {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'アカウント管理', selector:"parent_element_text"}, 
    //               {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'アカウント管理', selector:"text"}, 
    //           ]},    
    //           {
    //             type: ACTION_TYPE.COMBINE,
    //             options: [
    //               // First try: click delete directly in row
    //               {type: ACTION_TYPE.SINGLE, action: "click", selector: "contain_text", cssSelector: "削除"},
    //               // Action menu icon
    //               {type: ACTION_TYPE.SINGLE, action: "click", selector: "icon_img", cssSelector: "action"}
    //             ]
    //           },
    //           {type: ACTION_TYPE.SINGLE, action: "click", selector: "icon_img", cssSelector: "delete"},
    //           {type: ACTION_TYPE.SINGLE, action: "is_existed", selector: "xpath", cssSelector: `//*[contains(normalize-space(text()), "しいですか")]`}
    //       ],
    //       project: "common"
    //   }


    //   Case 3
    //   モーダル内の「キャンセル」を押下	アカウント管理画面に戻ること
    //   {
    //       testcase: "Click cancel in the modal to return to the account management screen",
    //       actions: [
    //           {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url"},
    //           {type: ACTION_TYPE.SINGLE, action: "type", cssSelector:'input[type="text"]', selector:"css", index: 0, value: "$username"},
    //           {type: ACTION_TYPE.SINGLE, action: "type", cssSelector:'input[type="password"]', selector:"css", index: 0, value: "$password"},
    //           {type: ACTION_TYPE.COMBINE, options: [
    //               {type: ACTION_TYPE.SINGLE, action: "click", selector: "css", cssSelector: 'input[type="submit"][value="ログイン"]'},
    //               {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'ログイン', selector:"login_btn_text"}
    //           ]},
    //           {type: ACTION_TYPE.COMBINE, options: [
    //               // To avoid: element click intercepted
    //               {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'アカウント管理', selector:"parent_element_text"}, 
    //               {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'アカウント管理', selector:"text"}, 
    //           ]},    
    //           {
    //             type: ACTION_TYPE.COMBINE,
    //             options: [
    //               // First try: click delete directly in row
    //               {type: ACTION_TYPE.SINGLE, action: "click", selector: "contain_text", cssSelector: "削除"},
    //               // Action menu icon
    //               {type: ACTION_TYPE.SINGLE, action: "click", selector: "icon_img", cssSelector: "action"}
    //             ]
    //           },
    //           {type: ACTION_TYPE.SINGLE, action: "click", selector: "icon_img", cssSelector: "delete"},
    //           {type: ACTION_TYPE.SINGLE, action: "is_existed", selector: "xpath", cssSelector: `//*[contains(normalize-space(text()), "しいですか")]`},
    //           {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'キャンセル', selector:"text"}, 
    //           {type: ACTION_TYPE.SINGLE, action: "is_not_existed", selector: "xpath", cssSelector: `//*[contains(normalize-space(text()), "しいですか")]`}, 
    //       ],
    //       project: "common"
    //   }


    // ---------------------------------------------------------------------
      // SB-F01-0001 
      // {
      //     testcase: `Confirm wording - Step confirm: \"1. Launch the application\n2. Select \\"Main components\\"\n3. Select \\"ConfirmDialog\\"\n4. Select \\"Title\\"\n5. Press on \\"Title1\\" button.\n6. Check the title\"
      //     - Expectation Result: \"'6. Display Confirm Dialog have title with text as \\"Confirmation\\", message with text as \\"The default message\\"\"`,
      //     actions: [
      //         {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url", description: "Launch the application"},
      //         {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Confirm Dialog', selector:"text", description: "Select 'Confirm Dialog'"},
      //         {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Title', selector:"text", description: "Select 'Title'"},
      //         {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Title1', selector:"text", description: "Press on 'Title1'"},
      //         {type: ACTION_TYPE.COMBINE, options: [
      //           {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector: `Confirmation`, selector: "text", 
      //           description: "Check the title - Display Confirm Dialog have title text as 'Confirmation', message with text as 'The default message"},
      //           {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector: `The default message`, selector: "text", 
      //           description: "Check the title - Display Confirm Dialog have title text as 'Confirmation', message with text as 'The default message"},
      //         ],
      //         description: "Check the title - Display Confirm Dialog have title text as 'Confirmation', message with text as 'The default message"
      //         },
      //     ],
      //     project: "Common_Resource"
      // },   

      // // // SB-F01-0002
      // {
      //     testcase: `Confirm wording - Step confirm: \"1. Launch the application\n2. Select \\"Main components\\"\n3. Select \\"ConfirmDialog\\"\n4. Select \\"Title\\"\n5. Press on \\"Title2\\" button.\n6. Check the title\"
      //     - Expectation Result: \"'6. Display Confirm Dialog have title with text as \\"Confirm you want to delete the content\\", message with text as \\"The default message\\"\"`,
      //     actions: [
      //         {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url", description: "Launch the application"},
      //         {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Confirm Dialog', selector:"text", description: "Select 'Confirm Dialog'"},
      //         {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Title', selector:"text", description: "Select 'Title'"},
      //         {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Title2', selector:"text", description: "Press on 'Title2'"},
      //         {type: ACTION_TYPE.COMBINE, options: [
      //           {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector: `Confirm you want to delete the content`, selector: "text", 
      //           description: "Check the title - Display Confirm Dialog have title text as 'Confirm you want to delete the content', message with text as 'The default message"},
      //           {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector: `The default message`, selector: "text", 
      //           description: "Check the title - Display Confirm Dialog have title text as 'Confirm you want to delete the content', message with text as 'The default message"},
      //         ],
      //         description: "Check the title - Display Confirm Dialog have title text as 'Confirmation', message with text as 'The default message"
      //         }
      //     ],
      //     project: "Common_Resource"
      // },   

      // SB-F01-0003
      {
          testcase: `Confirm wording - Step confirm: \"1. Launch the application\n2. Select \\"Main components\\"\n3. Select \\"ConfirmDialog\\"\n4. Select \\"Title\\"\n5. Press on \\"Title3\\" button.\n6. Check the title\"
          - Expectation Result: \"'6. Display Confirm Dialog have title with text as \\"Confirm you want to delete the content\\", message with text as \\"The default message\\"\"`,
          actions: [
              {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url", description: "Launch the application"},
              {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Confirm Dialog', selector:"text", description: "Select 'Confirm Dialog'"},
              {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Title', selector:"text", description: "Select 'Title'"},
              {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Title3', selector:"text", description: "Press on 'Title3'"},
              {type: ACTION_TYPE.COMBINE, options: [
                {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector: `Confirm you really want to delete the content shown below`, selector: "text", 
                description: "Check the title - Display Confirm Dialog have title text as 'Confirm you want to delete the content', message with text as 'The default message"},
                {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector: `The default message`, selector: "text", 
                description: "Check the title - Display Confirm Dialog have title text as 'Confirm you want to delete the content', message with text as 'The default message"},
              ],
              description: "Check the title - Display Confirm Dialog have title text as 'Confirm you really want to delete the content shown below', message with text as 'The default message"
              }
          ],
          project: "Common_Resource"
      },  

      // SB-F01-0004
      {
          testcase: `Confirm wording - Step confirm: \"1. Launch the application\n2. Select \\"Main components\\"\n3. Select \\"ConfirmDialog\\"\n4. Select \\"Message\\"\n5. Press on \\"Message1\\" button.\n6. Check the message\"
          - Expectation Result: \"'6. Display Confirm Dialog have title with text as \\"Do you really want to do it?\\"`,
          actions: [
              {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url", description: "Launch the application"},
              {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Confirm Dialog', selector:"text", description: "Select 'Confirm Dialog'"},
              {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Message', selector:"text", description: "Select 'Message'"},
              {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Message1', selector:"text", description: "Press on 'Message1' button"},
              {type: ACTION_TYPE.COMBINE, options: [
                {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector: `Do you really want to do it?`, selector: "text", 
                description: "Check the title - Display Confirm Dialog have title with text as 'The default title', message with text as 'Do you really want to do it?'"},
                {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector: `The default title`, selector: "text", 
                  description: "Check the title - Display Confirm Dialog have title with text as 'The default title', message with text as 'Do you really want to do it?'"},
              ],
              description: "Check the title - Display Confirm Dialog have title with text as 'The default title', message with text as 'Do you really want to do it?'",
              }
          ],
          project: "Common_Resource"
      }, 

      // SB-F01-0005
      {
          testcase: `Confirm wording - Step confirm: \"1. Launch the application\n2. Select \\"Main components\\"\n3. Select \\"ConfirmDialog\\"\n4. Select \\"Message\\"\n5. Press on \\"Message2\\" button.\n6. Check the message\"
          - Expectation Result: \"'6. Display Confirm Dialog have title \\"The default title\\" with text as \\"Do you really want to delete the staff account content below?\\"`,
          actions: [
              {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url", description: "Launch the application"},
              {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Confirm Dialog', selector:"text", description: "Select 'Confirm Dialog'"},
              {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Message', selector:"text", description: "Select 'Message'"},
              {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Message2', selector:"text", description: "Press on 'Message2' button"},
              {type: ACTION_TYPE.COMBINE, options: [
                {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector: `Do you really want to delete the staff account content below?`, selector: "text", 
                description: "Check the title - Display Confirm Dialog have title with text as 'The default title', message with text as 'Do you really want to delete the staff account content below?'"},
                {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector: `The default title`, selector: "text", 
                description: "Check the title - Display Confirm Dialog have title with text as 'The default title', message with text as 'Do you really want to delete the staff account content below?'"},
              ],
              description: "Check the title - Display Confirm Dialog have title with text as 'The default title', message with text as 'Do you really want to delete the staff account content below?'",
              }
          ],
          project: "Common_Resource"
      } , 

      // SB-F01-0006
      {
          testcase: `Confirm wording - Step confirm: \"1. Launch the application\n2. Select \\"Main components\\"\n3. Select \\"ConfirmDialog\\"\n4. Select \\"Message\\"\n5. Press on \\"Message3\\" button.\n6. Check the message\"
          - Expectation Result: \"'6. Display Confirm Dialog have title \\"The default title\\" with text as \\"Do you really want to delete the content confirming that this staff account exists below?\\"`,
          actions: [
              {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url", description: "Launch the application"},
              {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Confirm Dialog', selector:"text", description: "Select 'Confirm Dialog'"},
              {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Message', selector:"text", description: "Select 'Message'"},
              {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Message3', selector:"text", description: "Press on 'Message3' button"},
              {type: ACTION_TYPE.COMBINE, options: [
                {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector: `Do you really want to delete the content confirming that this staff account exists below?`, selector: "text", 
                description: "Check the title - Display Confirm Dialog have title with text as 'The default title', message with text as 'Do you really want to delete the content confirming that this staff account exists below?'"},
                {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector: `The default title`, selector: "text", 
                description: "Check the title - Display Confirm Dialog have title with text as 'The default title', message with text as 'Do you really want to delete the content confirming that this staff account exists below?'"},
              ],
              description: "Check the title - Display Confirm Dialog have title with text as 'The default title', message with text as 'Do you really want to delete the content confirming that this staff account exists below?'",
              }
          ],
          project: "Common_Resource"
      }, 

      // SB-F01-0007 -> what screen size?
      
      // SB-F01-0009
      {
          testcase: `Confirm wording - Step confirm: \"1. Launch the application\n2. Select \\"Main components\\"\n3. Select \\"ConfirmDialog\\"\n4. Select \\"Skin\\"\n5. Tap on Button \\"Change Message Skin\\".\n6. Show the ConfirmDialog\"
          \n7.Check the skin of the message display - Expectation Result: \"'7. Display Confirm Dialog with message text color correct color "rgba(62, 214, 214, 1)", font-size 18px,
          font-family "Roboto-Regular", font-weight is normal`,
          actions: [
              {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url", description: "Launch the application"},
              {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Confirm Dialog', selector:"text", description: "Select 'ConfirmDialog'"},
              {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Skin', selector:"text", description: "Select 'Skin'"},
              {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Change Message Skin', selector:"text", description: " Tap on Button 'Change Message Skin'"},
              {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector:'The default message', selector:"text", description: "Show the ConfirmDialog"},
              {type: ACTION_TYPE.SINGLE, action: "verify_style", cssSelector: "The default message", selector: "text",
                styles: {
                  "font-size": "18px",
                  color: "rgba(62, 214, 214, 1)",
                  "font-family": "Roboto-Regular",
                  "font-weight": "400",
                },
                description: `Check the skin of the message display - Display Confirm Dialog with message text color correct color "rgba(62, 214, 214, 1)", font-size 18px,
                font-family "Roboto-Regular", font-weight is normal`
              },
          ],
          project: "Common_Resource"
      },  

      // SB-F01-0008
      {
          testcase: `Confirm wording - Step confirm: \"1. Launch the application\n2. Select \\"Main components\\"\n3. Select \\"ConfirmDialog\\"\n4. Select \\"Skin\\"\n5. Tap on Button \\"Change Title Skin\\".\n6. Show the ConfirmDialog\"
          7.Check the skin of the message display - Expectation Result: 7.Display Confirm Dialog with message text color correct color "rgba(62, 214, 214, 1)", font-size 18px,
          font-family "Roboto-Regular", font-weight is normal`,
          actions: [
              {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url", description: "Launch the application"},
              {
                type: ACTION_TYPE.SINGLE,
                action: "custom_code",
                cssSelector:'Confirm Dialog', selector:"text",
                customCode: `
                  await element.click();
                  return true;
                `,
                description: "Select 'Confirm Dialog'"
              },
              {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Skin', selector:"text", description: "Select 'Skin'"},
              {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Change Title Skin', selector:"text", description: "Tap on Button 'Change Message Skin'"},
              {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector:'The default title', selector:"text", description: "Show the ConfirmDialog"},
              {type: ACTION_TYPE.SINGLE, action: "verify_style", cssSelector: "The default title", selector: "text",
                styles: {
                  "font-size": "22px",
                  color: "rgba(235, 235, 28, 1)",
                  "font-family": "Roboto-Bold",
                  "font-weight": "700",
                },
                description: `Check the skin of the message display - Display Confirm Dialog with message text color correct color "rgba(62, 214, 214, 1)", font-size 18px,
                font-family "Roboto-Regular", font-weight is normal`
              },
          ],
          project: "Common_Resource"
      }, 
      
      
      // SB-F01-0010
      {
          testcase: `Confirm wording - Step confirm: \"1. Launch the application\n2. Select \\"Main components\\"\n3. Select \\"ConfirmDialog\\"\n4. Select \\"Skin\\"\n5. Tap on Button \\"Change Normal Skin\\".\n6. Show the ConfirmDialog\"
          7.Check normal skin of the "Cancel" and "Exec" button - Expectation Result: 7.Display "Cancel" button with normal color true to initial value
          "Yellow" - Display "Exec" button with normal color true to initial value "Yellow"`,
          actions: [
              {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url", description: "Launch the application"},
              {
                type: ACTION_TYPE.SINGLE,
                action: "custom_code",
                cssSelector:'Confirm Dialog', selector:"text",
                customCode: `
                  await element.click();
                  return true;
                `,
                description: "Select 'Confirm Dialog'"
              },
              {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Skin', selector:"text", description: "Select 'Skin'"},
              {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Change Normal Skin', selector:"text", description: "Tap on Button 'Change Normal Skin'"},
              {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector:'The default title', selector:"text", description: "Show the ConfirmDialog"},
              {type: ACTION_TYPE.COMBINE, options: [
                {type: ACTION_TYPE.SINGLE, action: "verify_style", cssSelector: "Cancel", selector: "text",
                  styles: {
                    color: "rgba(51, 51, 51, 1)",
                  },
                 description: `Check normal skin of the "Cancel" and "Exec" button Display "Cancel" button with normal color true to initial value
                "Yellow" - Display "Exec" button with normal color true to initial value "Yellow"`
                },
                {type: ACTION_TYPE.SINGLE, action: "verify_style", cssSelector: "OK", selector: "text",
                  styles: {
                    color: "rgba(51, 51, 51, 1)",
                  },
                  description: `Check normal skin of the "Cancel" and "Exec" button Display "Cancel" button with normal color true to initial value
                  "Yellow" - Display "Exec" button with normal color true to initial value "Yellow"`
                }
              ],
              description: `Check normal skin of the "Cancel" and "Exec" button Display "Cancel" button with normal color true to initial value
              "Yellow" - Display "Exec" button with normal color true to initial value "Yellow"`
              },
          ],
          project: "Common_Resource"
      }, 


    // SB-F01-0012 
      {
        testcase: `Confirm wording - Step confirm: \"1. Launch the application\n2. Select \\"Main components\\"\n3. Select \\"ConfirmDialog\\"\n4. Select \\"Skin\\"\n5. Tap on Button \\"Change Hover Skin\\".\n6. Show the ConfirmDialog\"
        7.Place the mouse cursor on "Cancel" and "Exec" button - Expectation Result: 7.Display "Cancel" button with hover color true to initial value
        "Green" - Display "Exec" button with normal color true to initial value "Green"`,
        actions: [
            {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url", description: "Launch the application"},
            {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Confirm Dialog', selector:"text", description: "Select 'Confirm Dialog'"},
            {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Skin', selector:"text", description: "Select 'Skin'"},
            {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Change Hover Skin', selector:"text", description: "Tap on Button 'Change Hover Skin'"},
            {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector:'The default title', selector:"text", description: "Show the ConfirmDialog"},
            {type: ACTION_TYPE.SINGLE, action: "verify_hover_style", cssSelector: "OK", selector: "text",
              styles: {
                "background-color": "rgba(13, 140, 13, 1)",
              },
              description: `Place the mouse cursor on "Cancel" and "Exec" button Display "Cancel" button with hover color true to initial value
              "Green" - Display "Exec" button with normal color true to initial value "Green"`
            },
        ],
        project: "Common_Resource"
    }, 

    // SB-F01-0013
    {
      testcase: `Confirm wording - Step confirm: \"1. Launch the application\n2. Select \\"Main components\\"\n3. Select \\"ConfirmDialog\\"\n4. Select \\"Execution\\"\n5. Tap on Button \\"Show Dialog 1\\".\n6. Show the ConfirmDialog\"
      7.Tap on button "Cancel" - Expectation Result: 7.Hide the ConfirmDialog`,
      actions: [
          {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url", description: "Launch the application"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Confirm Dialog', selector:"text", description: "Select 'ConfirmDialog'"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Execution', selector:"text", description: "Select 'Execution'"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Show Dialog 1', selector:"text", description: "Tap on Button 'Show Dialog 1'"},
          {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector:'The default title', selector:"text", description: "Show the ConfirmDialog"},
          {type: ACTION_TYPE.COMBINE, options: [
            {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Cancel', selector:"text", description: "Tap on button 'Cancel' - Hide the ConfirmDialog"},
            {type: ACTION_TYPE.SINGLE, action: "is_not_existed", cssSelector: "Cancel", selector: "text", description: "Tap on button 'Cancel' - Hide the ConfirmDialog"},
          ],
          description: "Tap on button 'Cancel' - Hide the ConfirmDialog"
          },
      ],
      project: "Common_Resource"
    },

    // SB-F01-0014
    {
      testcase: `Confirm wording - Step confirm: \"1. Launch the application\n2. Select \\"Main components\\"\n3. Select \\"ConfirmDialog\\"\n4. Select \\"Execution\\"\n5. Tap on Button \\"Show Dialog 2\\".\n6. Show the ConfirmDialog\"
      7.Tap on button "Exec" - Expectation Result: Hide the ConfirmDialog - Show the alert message "Success implementation"`,
      actions: [
          {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url", description: "Launch the application"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Confirm Dialog', selector:"text", description: "Select 'ConfirmDialog'"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Execution', selector:"text", description: "Select 'Execution'"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Show Dialog 2', selector:"text", description: "Tap on Button 'Show Dialog 2'"},
          {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector:'The default title', selector:"text", description: "Show the ConfirmDialog"},
          {type: ACTION_TYPE.COMBINE, options: [
            {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Exec', selector:"text", 
              description: `Tap on button "Exec" - Expectation Result: Hide the ConfirmDialog - Show the alert message "Success implementation"`
            },
            {type: ACTION_TYPE.SINGLE, action: "alert_message", cssSelector: "Successful implementation",
              description: `Tap on button "Exec" - Expectation Result: Hide the ConfirmDialog - Show the alert message "Success implementation"`
            },
          ],
          description: `Tap on button "Exec" - Expectation Result: Hide the ConfirmDialog - Show the alert message "Success implementation"`
        }
      ],
      project: "Common_Resource"
    },

    // SB-F01-0015
    {
      testcase: `Confirm Logic - Step confirm: \"1. Launch the application\n2. Select \\"Main components\\"\n3. Select \\"ConfirmDialog\\"\n4. Select \\"Others\\"\n5. Tap on Button \\"Change Title\\".\n6. Show the ConfirmDialog\"
      7.Check the title - Expectation Result: Display title with text as "Change"`,
      actions: [
          {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url", description: "Launch the application"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Confirm Dialog', selector:"text", description: "Select 'ConfirmDialog'"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Others', selector:"text", description: "Select 'Others'"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Change title', selector:"text", description: "Tap on Button: 'Change title'"},
          {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector:'The default message', selector:"text", description: "Show the ConfirmDialog"},
          {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector:'Change', selector:"text",
            description: `Check the title - Expectation Result: Display title with text as "Change"`
          },
      ],
      project: "Common_Resource"
    },

    // SB-F01-0016
    {
      testcase: `Confirm Logic - Step confirm: \"1. Launch the application\n2. Select \\"Main components\\"\n3. Select \\"ConfirmDialog\\"\n4. Select \\"Others\\"\n5. Tap on Button \\"Change message\\".\n6. Show the ConfirmDialog\"
      7.Check the message - Expectation Result: Display message with text as "Has the text been changed?"`,
      actions: [
          {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url", description: "Launch the application"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Confirm Dialog', selector:"text", description: "Select 'ConfirmDialog'"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Others', selector:"text", description: "Select 'Others'"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Change message', selector:"text", description: "Tap on Button: 'Change message'"},
          {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector:'The default title', selector:"text", description: "Show the ConfirmDialog"},
          {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector:'Has the text been changed?', selector:"text", 
            description: `Check the message - Expectation Result: Display message with text as "Has the text been changed?"`
          },
      ],
      project: "Common_Resource"
    },

    // SB-F01-0017
    {
      testcase: `Confirm Logic - Step confirm: \"1. Launch the application\n2. Select \\"Main components\\"\n3. Select \\"ConfirmDialog\\"\n4. Select \\"Others\\"\n5. Tap on Button \\"Hide title\\".\n6. Show the ConfirmDialog\"
      7.Check the title display - Expectation Result: Show the ConfirmDialog without title`,
      actions: [
          {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url", description: "Launch the application"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Confirm Dialog', selector:"text", description: "Select 'ConfirmDialog'"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Others', selector:"text", description: "Select 'Others'"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Hide title', selector:"text", description: "Tap on Button: 'Hide title'"},
          {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector:'The default message', selector:"text", 
            description: "Show the ConfirmDialog"
          },
          {type: ACTION_TYPE.SINGLE, action: "is_not_existed", cssSelector:'The default title', selector:"text", 
            description: "Check the title display - Expectation Result: Show the ConfirmDialog without title"
          },
      ],
      project: "Common_Resource"
    },

    // SB-F01-0018
    {
      testcase: `Confirm Logic - Step confirm: \"1. Launch the application\n2. Select \\"Main components\\"\n3. Select \\"ConfirmDialog\\"\n4. Select \\"Others\\"\n5. Tap on Button \\"Hide title\\".\n6. Show the ConfirmDialog\"
      7.Check the message display - Expectation Result: Show the ConfirmDialog without message`,
      actions: [
          {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url", description: "Launch the application"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Confirm Dialog', selector:"text", description: "Select 'ConfirmDialog'" },
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Others', selector:"text", description: "Select 'Others'"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Hide message', selector:"text", description: "Tap on Button: 'Hide message'"},
          {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector:'The default title', selector:"text", 
            description: "Show the ConfirmDialog"
          },
          {type: ACTION_TYPE.SINGLE, action: "is_not_existed", cssSelector:'The default message', selector:"text", 
            description: "Check the title display - Expectation Result: Show the ConfirmDialog without title"
          },
      ],
      project: "Common_Resource"
    },

    // SB-F01-0019
    {
      testcase: `Confirm Logic - Step confirm: \"1. Launch the application\n2. Select \\"Main components\\"\n3. Select \\"ConfirmDialog\\"\n4. Select \\"Others\\"\n5. Tap on Button \\"Hide Cancel\\".\n6. Show the ConfirmDialog\"
      7.Check the "Cancel" button - Expectation Result: Show the ConfirmDialog with only Exec button`,
      actions: [
          {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url", description: "Launch the application"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Confirm Dialog', selector:"text", description: "Select 'ConfirmDialog'"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Others', selector:"text", description: "Select 'Others'"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Hide cancel', selector:"text", description: "Tap on Button: 'Hide cancel'"},
          {type: ACTION_TYPE.SINGLE, action: "is_not_existed", cssSelector:'Cancel', selector:"text",
            description: `Check the "Cancel" button - Expectation Result: Show the ConfirmDialog with only Exec button`
          },
      ],
      project: "Common_Resource"
    },

    // SB-F01-0020
    {
      testcase: `Confirm Logic - Step confirm: \"1. Launch the application\n2. Select \\"Main components\\"\n3. Select \\"ConfirmDialog\\"\n4. Select \\"Others\\"\n5. Tap on Button \\"Show default dialog\\".\n6. Show the ConfirmDialog\"
      7.Check the UI - Expectation Result: Show the ConfirmDialog with full opiton (title, message, ok button, cancel button)`,
      actions: [
          {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url", description: "Launch the application"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Confirm Dialog', selector:"text", description: "Select 'ConfirmDialog'"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Others', selector:"text", description: "Select 'Others'"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Show default dialog', selector:"text", description: "Tap on Button: 'Show default dialog'"},
          {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector:'The default title', selector:"text",  description: "Show the ConfirmDialog"},
          {type: ACTION_TYPE.COMBINE, operator: OPERATOR.AND, options: [
            {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector:'The default title', selector:"text"},
            {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector:'The default message', selector:"text"},
            {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector:'Cancel', selector:"text"},
            {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector:'OK', selector:"text"},
          ],
          description: "Check the UI - Expectation Result: Show the ConfirmDialog with full opiton (title, message, ok button, cancel button)"
        },
      ],
      project: "Common_Resource"
    },

    // SB-F01-0021
    {
      testcase: `Confirm Logic - Step confirm: \"1. Launch the application\n2. Select \\"Main components\\"\n3. Select \\"ConfirmDialog\\"\n4. Select \\"Title\\"\n5. Press on \\"Show default dialog\\" button.
      6.Check the title, message - Expectation Result: 6. Display Confirm Dialog have title with text as "The default title", message with text as "The default message".`,
      actions: [
          {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url", description: "Launch the application"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Confirm Dialog', selector:"text", description: "Select 'ConfirmDialog'"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Title', selector:"text", description: "Select 'Title'" },
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Show Default Dialog', selector:"text", description: "Press on 'Show default dialog' button"},
          {type: ACTION_TYPE.COMBINE, operator: OPERATOR.AND, options: [
            {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector:'The default title', selector:"text",
              description: "Check the UI - Expectation Result: Show the ConfirmDialog with full opiton (title, message, ok button, cancel button)"
            },
            {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector:'The default message', selector:"text",
              description: "Check the UI - Expectation Result: Show the ConfirmDialog with full opiton (title, message, ok button, cancel button)"
            },
          ],
          description: "Check the UI - Expectation Result: Show the ConfirmDialog with full opiton (title, message, ok button, cancel button)"
        },
      ],
      project: "Common_Resource"
    },

    // SB-F01-0022
    {
      testcase: `Confirm Logic - Step confirm: \"1. Launch the application\n2. Select \\"Main components\\"\n3. Select \\"ConfirmDialog\\"\n4. Select \\"Message\\"\n5. Press on \\"Show default dialog\\" button.
      6.Check the title, message - Expectation Result: 6. Display Confirm Dialog have title with text as "The default title", message with text as "The default message".`,
      actions: [
          {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url", description: "Launch the application"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Confirm Dialog', selector:"text", description: "Select 'ConfirmDialog'"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Message', selector:"text", description: "Select 'Title'"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Show Default Dialog', selector:"text", description: "Press on 'Show default dialog' button"},
          {type: ACTION_TYPE.COMBINE, operator: OPERATOR.AND, options: [
            {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector:'The default title', selector:"text", 
              description: `Display Confirm Dialog have title with text as "The default title", message with text as "The default message`
            },
            {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector:'The default message', selector:"text",
              description: `Display Confirm Dialog have title with text as "The default title", message with text as "The default message`
            },
          ], 
          description: `Display Confirm Dialog have title with text as "The default title", message with text as "The default message`
        },
      ],
      project: "Common_Resource"
    },

    // SB-F01-0023
    {
      testcase: `Confirm Logic - Step confirm: \"1. Launch the application\n2. Select \\"Main components\\"\n3. Select \\"ConfirmDialog\\"\n4. Select \\"Skin\\"\n5. Press on \\"Show default dialog\\" button.
      6.Check the title, message, buttons - Expectation Result: '6. Display Confirm Dialog have title, message in black, the cancel button has a gray border and the exec button has a blue background.`,
      actions: [
          {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url", description: "Launch the application"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Confirm Dialog', selector:"text", description: "Select 'ConfirmDialog'"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Skin', selector:"text", description: "Select 'Skin'"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Show Default Dialog', selector:"text", description: "Press on 'Show default dialog' button"},
          {type: ACTION_TYPE.COMBINE, operator: OPERATOR.AND, options: [
            {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector:'The default title', selector:"text",
              description: `Check the title, message, buttons - Expectation Result: 'Display Confirm Dialog have title, message in black, the cancel button has a gray border and the exec button has a blue background.`
            },
            {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector:'The default message', selector:"text", 
              description: `Check the title, message, buttons - Expectation Result: 'Display Confirm Dialog have title, message in black, the cancel button has a gray border and the exec button has a blue background.`
            },
            {type: ACTION_TYPE.SINGLE, action: "is_existed", cssSelector:'Cancel', selector:"text", 
              description: `Check the title, message, buttons - Expectation Result: 'Display Confirm Dialog have title, message in black, the cancel button has a gray border and the exec button has a blue background.`
            },
            {type: ACTION_TYPE.SINGLE, action: "verify_style", cssSelector:'OK', selector:"text", 
              styles: {
                "background-color": "rgba(60, 108, 245, 1)",
              },
              description: `Check the title, message, buttons - Expectation Result: 'Display Confirm Dialog have title, message in black, the cancel button has a gray border and the exec button has a blue background.`
            },
          ], 
          description: `Check the title, message, buttons - Expectation Result: 'Display Confirm Dialog have title, message in black, the cancel button has a gray border and the exec button has a blue background.`
        },
      ],
      project: "Common_Resource"
    },

    // SB-F02-0014
    {
      testcase: `Confirm Logic - Step confirm: \"1. Launch the application\n2. Select \\"Main components\\"\n3. Select \\"MessageDialog\\"\n4. Select \\"Others\\"\n5. Tap on Button \\"Hide Dialog\\" .
      6. Show the MessageDialog
      7. Check dialog operation - Expectation Result: 'Hide the dialog after 5s.`,
      actions: [
          {type: ACTION_TYPE.SINGLE, action: "navigateTo", value: "$url", description: "Launch the application" },
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Message Dialog', selector:"text", description: "Select 'MessageDialog'"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Others', selector:"text", description: "Select 'Others'"},
          {type: ACTION_TYPE.SINGLE, action: "click", cssSelector:'Hide dialog', selector:"text", description: `Tap on Button: "Hide Dialog"`},
          {type: ACTION_TYPE.COMBINE, operator: OPERATOR.AND, options: [
            {type: ACTION_TYPE.SINGLE, action: "wait", cssSelector:'5000',
              description: `Check dialog operation - Expectation Result: 'Hide the dialog after 5s.`
            },
            {type: ACTION_TYPE.SINGLE, action: "is_not_existed", cssSelector:'The default title', selector:"text",
              description: `Check dialog operation - Expectation Result: 'Hide the dialog after 5s.`
            },
          ],
          description: `Check dialog operation - Expectation Result: 'Hide the dialog after 5s.`
        },
      ],
      project: "common"
    }


  ]


  
   
