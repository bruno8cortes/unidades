const conversion_table = {
  "mt": {
    "x": 1,
    "cm": 100,
    "km": 1000
  },

  "cm": {
    "x": 2,
    "mt": 100,
    "km": 100000
  },

  "km": {
    "x": 3,
    "mt": 1000,
    "cm": 100000
  }
}

function convert(a, b, n) {
  let pos_a = conversion_table[a].x
  let pos_b = conversion_table[b].x

  if (pos_a < pos_b) {
    console.log("A is lower than B " + n +" " + pos_b)

    return n / conversion_table[b][a]
  } else {
    console.log("A is higher than B")
    return n * conversion_table[b][a]
  }
}

window.onload = () => {
  let input_unit_type = document.getElementById("input_unit")
  let output_unit_type = document.getElementById("output_unit")
  let input_number = document.getElementById("unit")
  let convert_button = document.getElementById("convert")


  convert_button.onclick = () => {
    let a = input_unit_type.value;
    let b = output_unit_type.value;
    let n = input_number.value
    let result = convert(a,b,n)

    console.log("Result: " + result)

    let output = document.getElementById("mevoyasuicidar")

    output.innerText = result + b
  }
}