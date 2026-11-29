export async function POST(request: Request) {
    const { searchParams } = new URL(request.url)
    // const id = searchParams.get('id')
    const res = await fetch("http://acutech-100:5533/api/sym_login/Signin", {
        "headers": {
            "accept": "*/*",
            "accept-language": "en-US,en;q=0.9",
            "cache-control": "no-cache",
            "content-type": "application/json",
            "pragma": "no-cache"
        },
        "referrer": "http://acutech-100:5533/swagger/index.html",
        "referrerPolicy": "strict-origin-when-cross-origin",
        "body": "\n{\n    \"user_id\": 0,\n    \"org_id\": 0,\n    \"installation_id\": 0,\n    \"user_name\": \"system\",\n    \"password\": \"Server@123\",\n    \"json_browser\": \"[{\\\"login_source\\\":\\\"WEBTOOL\\\",\\\"browser_name\\\":\\\"Chrome\\\",\\\"browser_version\\\":\\\"\\\",\\\"browser_type\\\":\\\"\\\",\\\"application_version\\\":\\\"\\\",\\\"application_version_code\\\":\\\"\\\",\\\"apk_version\\\":\\\"\\\"}]\",\n    \"action\": \"\",\n    \"error\": \"\"\n}\n \n ",
        "method": "POST",


        // "credentials": "include"
    });
    //const product = await res.json()

    return new Response('hello', {
        status: 200,
        //   headers: res.headers

        headers: {
            'Set-Cookie': 'HIMSCOOKIES=CfDJ8MVYAOOIomRJq1cxbXxjjs2VopdvgahAQO0TfU24OUhP13BN53AjWMYXaXTxhy5p25qwZtBQmRNPdTMD1yDzowNC3RfA5tygeclbkItlGW9b6FPkx_1hfkwoGFPIxjHBasjXHUJNRzYwfsi28xx7kbVtmkogUsO4tNuYhdmFpVtG6K56X55O3trDn_Hu864N6XU0S8JoYiyfxuVhYzcVK1pPELhq9NfImptTtjJHFoDhh97bNBCdCtrRe1yPMM-DlPHstKOv3OjJBZ5kWIiZHJNIx7P7kE0axgOaS3ckit00IwCDKLFKMJF7Mbs56q8-FhkJJBpeXjrinbYvx5Nlz3MugeFkHSPTasJrlhrrpNJFz5ZTrltf-mV0mj9oIfbh0IZ25k1_GIFCgQdPpmmVAA27hI3p0tcBOzb8EyolRmBSI8lS8NE6tbrxe75vf_wG9gVFSt7uIy1qZ3_AuusiqLpE6FizmTNuLw_NrzP6xRQsxjsscRM8__0cFp4LLwV0z2Rui4INZsbjF7P_1d8Nj4MPlTwsBiruLxC4y_7F56Z2r5-eIXGa0cqt-QH5B2PVSseV6bntCxFOaowSBiX0BgFORPt9J9Mq_sAW2W_i9cwSs5YNVyQsO9J3HOGTQTwc70slEO-HLCZAAZuignMQNxvqRPaBm8HMbhkw9BDTGt5U5FD1Lx6IwRzmRBDvRRrYy-Xhch8IgALRrJVMnkQCG6A',

            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
            // "credentials": "include"


        },


    })
}