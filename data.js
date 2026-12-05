/**
 * TouchHub presentation data.
 * benchmark[].methods: { id, name, fullName, value }; lower is better.
 * robotClips: hand sharpa/xhand; task bulb/cup/wipe; relative video/poster paths.
 * successRates[].methods: { name, value, ci95 } in percent.
 * heldOutSkins: false activation as a fraction.
 */
window.TOUCHHUB_DATA ={
  "benchmark": [
    {
      "id": "acc_10mm",
      "label": "10 mm accuracy",
      "unit": "accuracy",
      "direction": "higher",
      "decimals": 3,
      "sameSkinReference": 0.775,
      "methods": [
        { "id": "geometry", "name": "Geometric transport", "fullName": "Geometric transport (no learned weights)", "value": 0.743 },
        { "id": "fact", "name": "FACT-style", "fullName": "FACT-style (per-finger pooling on full-hand taxels)", "value": 0.173 },
        { "id": "opentac", "name": "OpenTac-style", "fullName": "OpenTac-style (area overlap)", "value": 0.620 },
        { "id": "dfm", "name": "Transport + DFM", "fullName": "Transport + DFM (flow on s0)", "value": 0.074 },
        { "id": "cyclegan", "name": "Transport + CycleGAN", "fullName": "Transport + CycleGAN (residual on s0)", "value": 0.215 },
        { "id": "threshold", "name": "Transport + threshold", "fullName": "Transport + threshold (0.05 + linear gain)", "value": 0.679 },
        { "id": "touchhub", "name": "TouchHub", "fullName": "TouchHub (Ours)", "value": 0.731 }
      ]
    },
    {
      "id": "acc_twofinger",
      "label": "Two-finger accuracy",
      "unit": "accuracy",
      "direction": "higher",
      "decimals": 3,
      "sameSkinReference": 0.438,
      "methods": [
        { "id": "geometry", "name": "Geometric transport", "fullName": "Geometric transport (no learned weights)", "value": 0.388 },
        { "id": "fact", "name": "FACT-style", "fullName": "FACT-style (per-finger pooling on full-hand taxels)", "value": 0.046 },
        { "id": "opentac", "name": "OpenTac-style", "fullName": "OpenTac-style (area overlap)", "value": 0.288 },
        { "id": "dfm", "name": "Transport + DFM", "fullName": "Transport + DFM (flow on s0)", "value": 0.122 },
        { "id": "cyclegan", "name": "Transport + CycleGAN", "fullName": "Transport + CycleGAN (residual on s0)", "value": 0.096 },
        { "id": "threshold", "name": "Transport + threshold", "fullName": "Transport + threshold (0.05 + linear gain)", "value": 0.282 },
        { "id": "touchhub", "name": "TouchHub", "fullName": "TouchHub (Ours)", "value": 0.377 }
      ]
    },
    {
      "id": "false_activation",
      "label": "False activation",
      "unit": "fraction",
      "direction": "lower",
      "decimals": 3,
      "sameSkinReference": null,
      "methods": [
        {
          "id": "geometry",
          "name": "Geometric transport",
          "fullName": "Geometric transport (no learned weights)",
          "value": 0.534
        },
        {
          "id": "fact",
          "name": "FACT-style",
          "fullName": "FACT-style (per-finger pooling on full-hand taxels)",
          "value": 0.546
        },
        {
          "id": "opentac",
          "name": "OpenTac-style",
          "fullName": "OpenTac-style (area overlap)",
          "value": 0.082
        },
        {
          "id": "dfm",
          "name": "Transport + DFM",
          "fullName": "Transport + DFM (flow on s0)",
          "value": 0.678
        },
        {
          "id": "cyclegan",
          "name": "Transport + CycleGAN",
          "fullName": "Transport + CycleGAN (residual on s0)",
          "value": 0.42
        },
        {
          "id": "threshold",
          "name": "Transport + threshold",
          "fullName": "Transport + threshold (0.05 + linear gain)",
          "value": 0.102
        },
        {
          "id": "touchhub",
          "name": "TouchHub",
          "fullName": "TouchHub",
          "value": 0.076
        }
      ]
    },
    {
      "id": "log_reading_error",
      "label": "Log-reading error",
      "unit": "log-reading error",
      "direction": "lower",
      "decimals": 2,
      "sameSkinReference": 0.17,
      "methods": [
        {
          "id": "geometry",
          "name": "Geometric transport",
          "fullName": "Geometric transport (no learned weights)",
          "value": 1.54
        },
        {
          "id": "fact",
          "name": "FACT-style",
          "fullName": "FACT-style (per-finger pooling on full-hand taxels)",
          "value": 1.42
        },
        {
          "id": "opentac",
          "name": "OpenTac-style",
          "fullName": "OpenTac-style (area overlap)",
          "value": 0.86
        },
        {
          "id": "dfm",
          "name": "Transport + DFM",
          "fullName": "Transport + DFM (flow on s0)",
          "value": 2.83
        },
        {
          "id": "cyclegan",
          "name": "Transport + CycleGAN",
          "fullName": "Transport + CycleGAN (residual on s0)",
          "value": 1.6
        },
        {
          "id": "threshold",
          "name": "Transport + threshold",
          "fullName": "Transport + threshold (0.05 + linear gain)",
          "value": 0.93
        },
        {
          "id": "touchhub",
          "name": "TouchHub",
          "fullName": "TouchHub",
          "value": 0.6
        }
      ]
    }
  ],
  "robotClips": [
    {
      "hand": "sharpa",
      "method": "TouchHub",
      "methodId": "touchhub",
      "task": "bulb",
      "taskLabel": "Light Bulb Screwing",
      "outcome": "Success",
      "speedLabel": "6\u00d7",
      "speed": 6.0,
      "durationSeconds": 10.0,
      "motionSeconds": 8.0,
      "endHoldSeconds": 2.0,
      "video": "assets/robots/sharpa/touchhub_bulb.mp4",
      "poster": "assets/robots/sharpa/touchhub_bulb_middle.png",
      "sourceFile": "Sharpa/Light Bulb Screwing/TouchHub-Success-1.mp4",
      "availableFailures": 0
    },
    {
      "hand": "sharpa",
      "method": "TouchHub",
      "methodId": "touchhub",
      "task": "cup",
      "taskLabel": "Paper Cup Separation",
      "outcome": "Success",
      "speedLabel": "4\u00d7",
      "speed": 4.0,
      "durationSeconds": 10.0,
      "motionSeconds": 7.0,
      "endHoldSeconds": 3.0,
      "video": "assets/robots/sharpa/touchhub_cup.mp4",
      "poster": "assets/robots/sharpa/touchhub_cup_middle.png",
      "sourceFile": "Sharpa/Paper Cup Separation/TouchHub-Success-1.mp4",
      "availableFailures": 0
    },
    {
      "hand": "sharpa",
      "method": "TouchHub",
      "methodId": "touchhub",
      "task": "wipe",
      "taskLabel": "Whiteboard Wiping",
      "outcome": "Success",
      "speedLabel": "6\u00d7",
      "speed": 6.0,
      "durationSeconds": 10.0,
      "motionSeconds": 6.833333333333333,
      "endHoldSeconds": 3.166666666666667,
      "video": "assets/robots/sharpa/touchhub_wipe.mp4",
      "poster": "assets/robots/sharpa/touchhub_wipe_middle.png",
      "sourceFile": "Sharpa/Whiteboard Wiping/TouchHub-Success-1.mp4",
      "availableFailures": 0
    },
    {
      "hand": "sharpa",
      "method": "Robot only",
      "methodId": "robot_only",
      "task": "bulb",
      "taskLabel": "Light Bulb Screwing",
      "outcome": "Failure",
      "speedLabel": "12\u00d7",
      "speed": 12.0,
      "durationSeconds": 10.0,
      "motionSeconds": 7.341666666666666,
      "endHoldSeconds": 2.658333333333334,
      "video": "assets/robots/sharpa/robot_only_bulb.mp4",
      "poster": "assets/robots/sharpa/robot_only_bulb_middle.png",
      "sourceFile": "Sharpa/Light Bulb Screwing/Robot only-Failure-1.mp4",
      "availableFailures": 1
    },
    {
      "hand": "sharpa",
      "method": "Robot only",
      "methodId": "robot_only",
      "task": "cup",
      "taskLabel": "Paper Cup Separation",
      "outcome": "Failure",
      "speedLabel": "2.5\u00d7",
      "speed": 2.5,
      "durationSeconds": 10.0,
      "motionSeconds": 7.026666800000001,
      "endHoldSeconds": 2.973333199999999,
      "video": "assets/robots/sharpa/robot_only_cup.mp4",
      "poster": "assets/robots/sharpa/robot_only_cup_middle.png",
      "sourceFile": "Sharpa/Paper Cup Separation/Robot only-Failure-1.mp4",
      "availableFailures": 3
    },
    {
      "hand": "sharpa",
      "method": "Robot only",
      "methodId": "robot_only",
      "task": "wipe",
      "taskLabel": "Whiteboard Wiping",
      "outcome": "Success",
      "speedLabel": "4\u00d7",
      "speed": 4.0,
      "durationSeconds": 10.0,
      "motionSeconds": 7.275,
      "endHoldSeconds": 2.7249999999999996,
      "video": "assets/robots/sharpa/robot_only_wipe.mp4",
      "poster": "assets/robots/sharpa/robot_only_wipe_middle.png",
      "sourceFile": "Sharpa/Whiteboard Wiping/Robot only-Success-1.mp4",
      "availableFailures": 0
    },
    {
      "hand": "sharpa",
      "method": "Human touch masked",
      "methodId": "human_touch_masked",
      "task": "bulb",
      "taskLabel": "Light Bulb Screwing",
      "outcome": "Failure",
      "speedLabel": "3.5\u00d7",
      "speed": 3.5,
      "durationSeconds": 10.0,
      "motionSeconds": 7.063142857142857,
      "endHoldSeconds": 2.936857142857143,
      "video": "assets/robots/sharpa/human_touch_masked_bulb.mp4",
      "poster": "assets/robots/sharpa/human_touch_masked_bulb_middle.png",
      "sourceFile": "Sharpa/Light Bulb Screwing/Human touch masked-Failure-1.mp4",
      "availableFailures": 1
    },
    {
      "hand": "sharpa",
      "method": "Human touch masked",
      "methodId": "human_touch_masked",
      "task": "cup",
      "taskLabel": "Paper Cup Separation",
      "outcome": "Failure",
      "speedLabel": "2\u00d7",
      "speed": 2.0,
      "durationSeconds": 10.0,
      "motionSeconds": 6.085,
      "endHoldSeconds": 3.915,
      "video": "assets/robots/sharpa/human_touch_masked_cup.mp4",
      "poster": "assets/robots/sharpa/human_touch_masked_cup_middle.png",
      "sourceFile": "Sharpa/Paper Cup Separation/Human touch masked-Failure-1.mp4",
      "availableFailures": 2
    },
    {
      "hand": "sharpa",
      "method": "Human touch masked",
      "methodId": "human_touch_masked",
      "task": "wipe",
      "taskLabel": "Whiteboard Wiping",
      "outcome": "Failure",
      "speedLabel": "4\u00d7",
      "speed": 4.0,
      "durationSeconds": 10.0,
      "motionSeconds": 7.19166675,
      "endHoldSeconds": 2.8083332499999996,
      "video": "assets/robots/sharpa/human_touch_masked_wipe.mp4",
      "poster": "assets/robots/sharpa/human_touch_masked_wipe_middle.png",
      "sourceFile": "Sharpa/Whiteboard Wiping/Human touch masked-Failure-1.mp4",
      "availableFailures": 1
    },
    {
      "hand": "xhand",
      "method": "TouchHub",
      "methodId": "touchhub",
      "task": "bulb",
      "taskLabel": "Light Bulb Screwing",
      "outcome": "Success",
      "speedLabel": "6\u00d7",
      "speed": 6.0,
      "durationSeconds": 10.0,
      "motionSeconds": 7.833333333333333,
      "endHoldSeconds": 2.166666666666667,
      "video": "assets/robots/xhand/touchhub_bulb.mp4",
      "poster": "assets/robots/xhand/touchhub_bulb_middle.png",
      "sourceFile": "XHand/Light Bulb Screwing/TouchHub-Success-1.mp4",
      "availableFailures": 0
    },
    {
      "hand": "xhand",
      "method": "TouchHub",
      "methodId": "touchhub",
      "task": "cup",
      "taskLabel": "Paper Cup Separation",
      "outcome": "Success",
      "speedLabel": "2\u00d7",
      "speed": 2.0,
      "durationSeconds": 10.0,
      "motionSeconds": 6.45,
      "endHoldSeconds": 3.55,
      "video": "assets/robots/xhand/touchhub_cup.mp4",
      "poster": "assets/robots/xhand/touchhub_cup_middle.png",
      "sourceFile": "XHand/Paper Cup Separation/TouchHub-Success-1.mp4",
      "availableFailures": 0
    },
    {
      "hand": "xhand",
      "method": "TouchHub",
      "methodId": "touchhub",
      "task": "wipe",
      "taskLabel": "Whiteboard Wiping",
      "outcome": "Success",
      "speedLabel": "2\u00d7",
      "speed": 2.0,
      "durationSeconds": 10.0,
      "motionSeconds": 7.25,
      "endHoldSeconds": 2.75,
      "video": "assets/robots/xhand/touchhub_wipe.mp4",
      "poster": "assets/robots/xhand/touchhub_wipe_middle.png",
      "sourceFile": "XHand/Whiteboard Wiping/TouchHub-Success-1.mp4",
      "availableFailures": 0
    },
    {
      "hand": "xhand",
      "method": "Robot only",
      "methodId": "robot_only",
      "task": "bulb",
      "taskLabel": "Light Bulb Screwing",
      "outcome": "Failure",
      "speedLabel": "8\u00d7",
      "speed": 8.0,
      "durationSeconds": 10.0,
      "motionSeconds": 7.4750000000000005,
      "endHoldSeconds": 2.5249999999999995,
      "video": "assets/robots/xhand/robot_only_bulb.mp4",
      "poster": "assets/robots/xhand/robot_only_bulb_middle.png",
      "sourceFile": "XHand/Light Bulb Screwing/Robot only-Failure-1.mp4",
      "availableFailures": 1
    },
    {
      "hand": "xhand",
      "method": "Robot only",
      "methodId": "robot_only",
      "task": "cup",
      "taskLabel": "Paper Cup Separation",
      "outcome": "Failure",
      "speedLabel": "2\u00d7",
      "speed": 2.0,
      "durationSeconds": 10.0,
      "motionSeconds": 6.15,
      "endHoldSeconds": 3.8499999999999996,
      "video": "assets/robots/xhand/robot_only_cup.mp4",
      "poster": "assets/robots/xhand/robot_only_cup_middle.png",
      "sourceFile": "XHand/Paper Cup Separation/Robot only-Failure-1.mp4",
      "availableFailures": 2
    },
    {
      "hand": "xhand",
      "method": "Robot only",
      "methodId": "robot_only",
      "task": "wipe",
      "taskLabel": "Whiteboard Wiping",
      "outcome": "Success",
      "speedLabel": "3\u00d7",
      "speed": 3.0,
      "durationSeconds": 10.0,
      "motionSeconds": 6.900000000000001,
      "endHoldSeconds": 3.0999999999999988,
      "video": "assets/robots/xhand/robot_only_wipe.mp4",
      "poster": "assets/robots/xhand/robot_only_wipe_middle.png",
      "sourceFile": "XHand/Whiteboard Wiping/Robot only-Success-1.mp4",
      "availableFailures": 0
    },
    {
      "hand": "xhand",
      "method": "Human touch masked",
      "methodId": "human_touch_masked",
      "task": "bulb",
      "taskLabel": "Light Bulb Screwing",
      "outcome": "Failure",
      "speedLabel": "10\u00d7",
      "speed": 10.0,
      "durationSeconds": 10.0,
      "motionSeconds": 6.67,
      "endHoldSeconds": 3.33,
      "video": "assets/robots/xhand/human_touch_masked_bulb.mp4",
      "poster": "assets/robots/xhand/human_touch_masked_bulb_middle.png",
      "sourceFile": "XHand/Light Bulb Screwing/Human touch masked-Failure-1.mp4",
      "availableFailures": 1
    },
    {
      "hand": "xhand",
      "method": "Human touch masked",
      "methodId": "human_touch_masked",
      "task": "cup",
      "taskLabel": "Paper Cup Separation",
      "outcome": "Failure",
      "speedLabel": "2\u00d7",
      "speed": 2.0,
      "durationSeconds": 10.0,
      "motionSeconds": 6.65,
      "endHoldSeconds": 3.3499999999999996,
      "video": "assets/robots/xhand/human_touch_masked_cup.mp4",
      "poster": "assets/robots/xhand/human_touch_masked_cup_middle.png",
      "sourceFile": "XHand/Paper Cup Separation/Human touch masked-Failure-1.mp4",
      "availableFailures": 2
    },
    {
      "hand": "xhand",
      "method": "Human touch masked",
      "methodId": "human_touch_masked",
      "task": "wipe",
      "taskLabel": "Whiteboard Wiping",
      "outcome": "Success",
      "speedLabel": "10\u00d7",
      "speed": 10.0,
      "durationSeconds": 10.0,
      "motionSeconds": 7.44,
      "endHoldSeconds": 2.5599999999999996,
      "video": "assets/robots/xhand/human_touch_masked_wipe.mp4",
      "poster": "assets/robots/xhand/human_touch_masked_wipe_middle.png",
      "sourceFile": "XHand/Whiteboard Wiping/Human touch masked-Success-1.mp4",
      "availableFailures": 0
    },
    {
      "hand": "sharpa",
      "task": "bulb",
      "taskLabel": "Light Bulb Screwing",
      "method": "Human only",
      "methodId": "human_only",
      "outcome": "Failure",
      "speedLabel": "4.5\u00d7",
      "speed": 4.5,
      "durationSeconds": 10,
      "video": "assets/robots/sharpa/human_only_bulb.mp4",
      "poster": "assets/robots/sharpa/human_only_bulb.jpg",
      "sourceFile": "Sharpa/Light Bulb Screwing/Human only-Failure-1.mp4",
      "availableFailures": 2
    },
    {
      "hand": "sharpa",
      "task": "bulb",
      "taskLabel": "Light Bulb Screwing",
      "method": "Touch thresholding",
      "methodId": "threshold",
      "outcome": "Success",
      "speedLabel": "13\u00d7",
      "speed": 13.0,
      "durationSeconds": 10,
      "video": "assets/robots/sharpa/threshold_bulb.mp4",
      "poster": "assets/robots/sharpa/threshold_bulb.jpg",
      "sourceFile": "Sharpa/Light Bulb Screwing/Touch thresholding-Success-1.mp4",
      "availableFailures": 0
    },
    {
      "hand": "sharpa",
      "task": "bulb",
      "taskLabel": "Light Bulb Screwing",
      "method": "FTP-1-style zone encoder",
      "methodId": "ftp1_style",
      "outcome": "Failure",
      "speedLabel": "4.5\u00d7",
      "speed": 4.5,
      "durationSeconds": 10,
      "video": "assets/robots/sharpa/ftp1_style_bulb.mp4",
      "poster": "assets/robots/sharpa/ftp1_style_bulb.jpg",
      "sourceFile": "Sharpa/Light Bulb Screwing/FTP-1-style zone encoder-Failure-1.mp4",
      "availableFailures": 1
    },
    {
      "hand": "sharpa",
      "task": "cup",
      "taskLabel": "Paper Cup Separation",
      "method": "Human only",
      "methodId": "human_only",
      "outcome": "Failure",
      "speedLabel": "4\u00d7",
      "speed": 4.0,
      "durationSeconds": 10,
      "video": "assets/robots/sharpa/human_only_cup.mp4",
      "poster": "assets/robots/sharpa/human_only_cup.jpg",
      "sourceFile": "Sharpa/Paper Cup Separation/Human only-Failure-1.mp4",
      "availableFailures": 2
    },
    {
      "hand": "sharpa",
      "task": "cup",
      "taskLabel": "Paper Cup Separation",
      "method": "Touch thresholding",
      "methodId": "threshold",
      "outcome": "Success",
      "speedLabel": "3.5\u00d7",
      "speed": 3.5,
      "durationSeconds": 10,
      "video": "assets/robots/sharpa/threshold_cup.mp4",
      "poster": "assets/robots/sharpa/threshold_cup.jpg",
      "sourceFile": "Sharpa/Paper Cup Separation/Touch thresholding-Success-1.mp4",
      "availableFailures": 0
    },
    {
      "hand": "sharpa",
      "task": "cup",
      "taskLabel": "Paper Cup Separation",
      "method": "FTP-1-style zone encoder",
      "methodId": "ftp1_style",
      "outcome": "Failure",
      "speedLabel": "4\u00d7",
      "speed": 4.0,
      "durationSeconds": 10,
      "video": "assets/robots/sharpa/ftp1_style_cup_failure1.mp4",
      "poster": "assets/robots/sharpa/ftp1_style_cup_failure1.jpg",
      "sourceFile": "Sharpa/Paper Cup Separation/FTP-1-style zone encoder-Failure-1.mp4",
      "availableFailures": 1
    },
    {
      "hand": "sharpa",
      "task": "wipe",
      "taskLabel": "Whiteboard Wiping",
      "method": "Human only",
      "methodId": "human_only",
      "outcome": "Failure",
      "speedLabel": "1\u00d7",
      "speed": 1,
      "durationSeconds": 10,
      "video": "assets/robots/sharpa/human_only_wipe.mp4",
      "poster": "assets/robots/sharpa/human_only_wipe.jpg",
      "sourceFile": "Sharpa/Whiteboard Wiping/Human only-Failure-1.mp4",
      "availableFailures": 2
    },
    {
      "hand": "sharpa",
      "task": "wipe",
      "taskLabel": "Whiteboard Wiping",
      "method": "Touch thresholding",
      "methodId": "threshold",
      "outcome": "Failure",
      "speedLabel": "3\u00d7",
      "speed": 3.0,
      "durationSeconds": 10,
      "video": "assets/robots/sharpa/threshold_wipe.mp4",
      "poster": "assets/robots/sharpa/threshold_wipe.jpg",
      "sourceFile": "Sharpa/Whiteboard Wiping/Touch thresholding-Failure-1.mp4",
      "availableFailures": 2
    },
    {
      "hand": "sharpa",
      "task": "wipe",
      "taskLabel": "Whiteboard Wiping",
      "method": "FTP-1-style zone encoder",
      "methodId": "ftp1_style",
      "outcome": "Failure",
      "speedLabel": "3\u00d7",
      "speed": 3.0,
      "durationSeconds": 10,
      "video": "assets/robots/sharpa/ftp1_style_wipe_failure1.mp4",
      "poster": "assets/robots/sharpa/ftp1_style_wipe_failure1.jpg",
      "sourceFile": "Sharpa/Whiteboard Wiping/FTP-1-style zone encoder-Failure-1.mp4",
      "availableFailures": 1
    },
    {
      "hand": "xhand",
      "task": "bulb",
      "taskLabel": "Light Bulb Screwing",
      "method": "Human only",
      "methodId": "human_only",
      "outcome": "Failure",
      "speedLabel": "7\u00d7",
      "speed": 7.0,
      "durationSeconds": 10,
      "video": "assets/robots/xhand/human_only_bulb.mp4",
      "poster": "assets/robots/xhand/human_only_bulb.jpg",
      "sourceFile": "XHand/Light Bulb Screwing/Human only-Failure-1.mp4",
      "availableFailures": 1
    },
    {
      "hand": "xhand",
      "task": "bulb",
      "taskLabel": "Light Bulb Screwing",
      "method": "Touch thresholding",
      "methodId": "threshold",
      "outcome": "Failure",
      "speedLabel": "2.5\u00d7",
      "speed": 2.5,
      "durationSeconds": 10,
      "video": "assets/robots/xhand/threshold_bulb.mp4",
      "poster": "assets/robots/xhand/threshold_bulb.jpg",
      "sourceFile": "XHand/Light Bulb Screwing/Touch thresholding-Failure-1.mp4",
      "availableFailures": 1
    },
    {
      "hand": "xhand",
      "task": "bulb",
      "taskLabel": "Light Bulb Screwing",
      "method": "FTP-1-style zone encoder",
      "methodId": "ftp1_style",
      "outcome": "Failure",
      "speedLabel": "7\u00d7",
      "speed": 7.0,
      "durationSeconds": 10,
      "video": "assets/robots/xhand/ftp1_style_bulb.mp4",
      "poster": "assets/robots/xhand/ftp1_style_bulb.jpg",
      "sourceFile": "XHand/Light Bulb Screwing/FTP-1-style zone encoder-Failure-1.mp4",
      "availableFailures": 2
    },
    {
      "hand": "xhand",
      "task": "cup",
      "taskLabel": "Paper Cup Separation",
      "method": "Human only",
      "methodId": "human_only",
      "outcome": "Failure",
      "speedLabel": "2.5\u00d7",
      "speed": 2.5,
      "durationSeconds": 10,
      "video": "assets/robots/xhand/human_only_cup.mp4",
      "poster": "assets/robots/xhand/human_only_cup.jpg",
      "sourceFile": "XHand/Paper Cup Separation/Human only-Failure-1.mp4",
      "availableFailures": 2
    },
    {
      "hand": "xhand",
      "task": "cup",
      "taskLabel": "Paper Cup Separation",
      "method": "Touch thresholding",
      "methodId": "threshold",
      "outcome": "Failure",
      "speedLabel": "3\u00d7",
      "speed": 3.0,
      "durationSeconds": 10,
      "video": "assets/robots/xhand/threshold_cup.mp4",
      "poster": "assets/robots/xhand/threshold_cup.jpg",
      "sourceFile": "XHand/Paper Cup Separation/Touch thresholding-Failure-1.mp4",
      "availableFailures": 1
    },
    {
      "hand": "xhand",
      "task": "cup",
      "taskLabel": "Paper Cup Separation",
      "method": "FTP-1-style zone encoder",
      "methodId": "ftp1_style",
      "outcome": "Failure",
      "speedLabel": "3\u00d7",
      "speed": 3.0,
      "durationSeconds": 10,
      "video": "assets/robots/xhand/ftp1_style_cup_failure1.mp4",
      "poster": "assets/robots/xhand/ftp1_style_cup_failure1.jpg",
      "sourceFile": "XHand/Paper Cup Separation/FTP-1-style zone encoder-Failure-1.mp4",
      "availableFailures": 1
    },
    {
      "hand": "xhand",
      "task": "wipe",
      "taskLabel": "Whiteboard Wiping",
      "method": "Human only",
      "methodId": "human_only",
      "outcome": "Failure",
      "speedLabel": "4.5\u00d7",
      "speed": 4.5,
      "durationSeconds": 10,
      "video": "assets/robots/xhand/human_only_wipe.mp4",
      "poster": "assets/robots/xhand/human_only_wipe.jpg",
      "sourceFile": "XHand/Whiteboard Wiping/Human only-Failure-1.mp4",
      "availableFailures": 1
    },
    {
      "hand": "xhand",
      "task": "wipe",
      "taskLabel": "Whiteboard Wiping",
      "method": "Touch thresholding",
      "methodId": "threshold",
      "outcome": "Failure",
      "speedLabel": "1.5\u00d7",
      "speed": 1.5,
      "durationSeconds": 10,
      "video": "assets/robots/xhand/threshold_wipe.mp4",
      "poster": "assets/robots/xhand/threshold_wipe.jpg",
      "sourceFile": "XHand/Whiteboard Wiping/Touch thresholding-Failure-1.mp4",
      "availableFailures": 1
    },
    {
      "hand": "xhand",
      "task": "wipe",
      "taskLabel": "Whiteboard Wiping",
      "method": "FTP-1-style zone encoder",
      "methodId": "ftp1_style",
      "outcome": "Success",
      "speedLabel": "2.5\u00d7",
      "speed": 2.5,
      "durationSeconds": 10,
      "video": "assets/robots/xhand/ftp1_style_wipe.mp4",
      "poster": "assets/robots/xhand/ftp1_style_wipe.jpg",
      "sourceFile": "XHand/Whiteboard Wiping/FTP-1-style zone encoder-Success-1.mp4",
      "availableFailures": 0
    }
  ],
  "successRates": [
    {
      "hand": "sharpa",
      "task": "bulb",
      "handLabel": "Sharpa W01",
      "taskLabel": "Light Bulb Screwing",
      "robotDemonstrations": 60,
      "methods": [
        {
          "name": "TouchHub",
          "value": 93,
          "ci95": [
            79,
            98
          ]
        },
        {
          "name": "Human touch masked",
          "value": 50,
          "ci95": [
            33,
            67
          ]
        },
        {
          "name": "Robot only",
          "value": 40,
          "ci95": [
            25,
            58
          ]
        },
        {
          "name": "Human only",
          "value": 30,
          "ci95": [
            17,
            48
          ]
        },
        {
          "name": "Touch thresholding",
          "value": 47,
          "ci95": [
            30,
            64
          ]
        },
        {
          "name": "FTP-1-style zone encoder",
          "value": 47,
          "ci95": [
            30,
            64
          ]
        }
      ]
    },
    {
      "hand": "sharpa",
      "task": "cup",
      "handLabel": "Sharpa W01",
      "taskLabel": "Paper Cup Separation",
      "robotDemonstrations": 44,
      "methods": [
        {
          "name": "TouchHub",
          "value": 90,
          "ci95": [
            74,
            97
          ]
        },
        {
          "name": "Human touch masked",
          "value": 60,
          "ci95": [
            42,
            75
          ]
        },
        {
          "name": "Robot only",
          "value": 0,
          "ci95": [
            0,
            11
          ]
        },
        {
          "name": "Human only",
          "value": 0,
          "ci95": [
            0,
            11
          ]
        },
        {
          "name": "Touch thresholding",
          "value": 100,
          "ci95": [
            89,
            100
          ]
        },
        {
          "name": "FTP-1-style zone encoder",
          "value": 57,
          "ci95": [
            39,
            73
          ]
        }
      ]
    },
    {
      "hand": "sharpa",
      "task": "wipe",
      "handLabel": "Sharpa W01",
      "taskLabel": "Whiteboard Wiping",
      "robotDemonstrations": 62,
      "methods": [
        {
          "name": "TouchHub",
          "value": 97,
          "ci95": [
            83,
            99
          ]
        },
        {
          "name": "Human touch masked",
          "value": 87,
          "ci95": [
            70,
            95
          ]
        },
        {
          "name": "Robot only",
          "value": 100,
          "ci95": [
            89,
            100
          ]
        },
        {
          "name": "Human only",
          "value": 0,
          "ci95": [
            0,
            11
          ]
        },
        {
          "name": "Touch thresholding",
          "value": 50,
          "ci95": [
            33,
            67
          ]
        },
        {
          "name": "FTP-1-style zone encoder",
          "value": 80,
          "ci95": [
            63,
            90
          ]
        }
      ]
    },
    {
      "hand": "xhand",
      "task": "bulb",
      "handLabel": "XHand 1 Pro",
      "taskLabel": "Light Bulb Screwing",
      "robotDemonstrations": 79,
      "methods": [
        {
          "name": "TouchHub",
          "value": 90,
          "ci95": [
            60,
            98
          ]
        },
        {
          "name": "Human touch masked",
          "value": 60,
          "ci95": [
            31,
            83
          ]
        },
        {
          "name": "Robot only",
          "value": 60,
          "ci95": [
            31,
            83
          ]
        },
        {
          "name": "Human only",
          "value": 30,
          "ci95": [
            11,
            60
          ]
        },
        {
          "name": "Touch thresholding",
          "value": 30,
          "ci95": [
            11,
            60
          ]
        },
        {
          "name": "FTP-1-style zone encoder",
          "value": 70,
          "ci95": [
            40,
            89
          ]
        }
      ]
    },
    {
      "hand": "xhand",
      "task": "cup",
      "handLabel": "XHand 1 Pro",
      "taskLabel": "Paper Cup Separation",
      "robotDemonstrations": 82,
      "methods": [
        {
          "name": "TouchHub",
          "value": 100,
          "ci95": [
            84,
            100
          ]
        },
        {
          "name": "Human touch masked",
          "value": 55,
          "ci95": [
            34,
            74
          ]
        },
        {
          "name": "Robot only",
          "value": 50,
          "ci95": [
            30,
            70
          ]
        },
        {
          "name": "Human only",
          "value": 35,
          "ci95": [
            18,
            57
          ]
        },
        {
          "name": "Touch thresholding",
          "value": 35,
          "ci95": [
            18,
            57
          ]
        },
        {
          "name": "FTP-1-style zone encoder",
          "value": 60,
          "ci95": [
            39,
            78
          ]
        }
      ]
    },
    {
      "hand": "xhand",
      "task": "wipe",
      "handLabel": "XHand 1 Pro",
      "taskLabel": "Whiteboard Wiping",
      "robotDemonstrations": 84,
      "methods": [
        {
          "name": "TouchHub",
          "value": 90,
          "ci95": [
            70,
            97
          ]
        },
        {
          "name": "Human touch masked",
          "value": 55,
          "ci95": [
            34,
            74
          ]
        },
        {
          "name": "Robot only",
          "value": 55,
          "ci95": [
            34,
            74
          ]
        },
        {
          "name": "Human only",
          "value": 25,
          "ci95": [
            11,
            47
          ]
        },
        {
          "name": "Touch thresholding",
          "value": 40,
          "ci95": [
            22,
            61
          ]
        },
        {
          "name": "FTP-1-style zone encoder",
          "value": 60,
          "ci95": [
            39,
            78
          ]
        }
      ]
    }
  ],
  "heldOutSkins": [
    {
      "name": "Both Matrix knit skins excluded (human + Wuji 2)",
      "geometryAcc10mm": 0.745,
      "touchhubAcc10mm": 0.729,
      "geometryFalseActivation": 0.568,
      "touchhubFalseActivation": 0.062,
      "geometryReadingError": 2.10,
      "touchhubReadingError": 0.69
    },
    {
      "name": "Leave-one-glove-out (registered 3D layout + stats)",
      "geometryAcc10mm": 0.743,
      "touchhubAcc10mm": 0.728,
      "geometryFalseActivation": 0.534,
      "touchhubFalseActivation": 0.087,
      "geometryReadingError": 1.54,
      "touchhubReadingError": 0.67
    },
    {
      "name": "Leave-one-glove-out (raw vendor CAD layout + stats)",
      "geometryAcc10mm": 0.671,
      "touchhubAcc10mm": 0.673,
      "geometryFalseActivation": 0.494,
      "touchhubFalseActivation": 0.090,
      "geometryReadingError": 1.52,
      "touchhubReadingError": 0.72
    }
  ],
  "newDevices": [
    { "name": "XHand 1 Pro", "modality": "Capacitive (robot)", "geomDrift": 14.8, "oursDrift": 13.9, "geomFA": 0.399, "oursFA": 0.081 },
    { "name": "Sharpa W01", "modality": "Optical (robot)", "geomDrift": 14.9, "oursDrift": 10.4, "geomFA": 0.418, "oursFA": 0.058 },
    { "name": "ModuTech", "modality": "Resistive film (glove)", "geomDrift": null, "oursDrift": null, "geomFA": 0.735, "oursFA": 0.112 },
    { "name": "TouchScale", "modality": "Distributed (public)", "geomDrift": 29.2, "oursDrift": 13.1, "geomFA": 0.423, "oursFA": 0.095 },
    { "name": "EgoExplorer (Wuji Glove)", "modality": "Resistive (public)", "geomDrift": 30.9, "oursDrift": 26.0, "geomFA": 0.469, "oursFA": 0.091 },
    { "name": "HumanTouch (Matrix CAD)", "modality": "Resistive knit (public)", "geomDrift": 16.6, "oursDrift": 12.4, "geomFA": 0.396, "oursFA": 0.121 }
  ],
  "ablations": [
    { "id": "geom", "name": "Geometric transport only", "acc10mm": 0.743, "fa": 0.534, "reading": 1.54 },
    { "id": "no_rest", "name": "Without footprint restoration", "acc10mm": 0.733, "fa": 0.444, "reading": 1.37 },
    { "id": "no_cal", "name": "Without scale calibration", "acc10mm": 0.731, "fa": 0.235, "reading": 0.68 },
    { "id": "full", "name": "TouchHub (full)", "acc10mm": 0.731, "fa": 0.076, "reading": 0.60 }
  ]
};
