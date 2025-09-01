
import { TiThSmallOutline } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { TbSoup } from "react-icons/tb";
import { GiFullPizza } from "react-icons/gi";
import { PiHamburgerFill } from "react-icons/pi";
import { MdOutlineFoodBank } from "react-icons/md";
import { CiBowlNoodles } from "react-icons/ci";

const Categories =[
    {
        id:1,
        name:"All",
        icon:<TiThSmallOutline className="w-8 h-8 text-green-600 " />
    },
    {
        id:2,
        name:"Breakfast",
        icon:<MdOutlineFreeBreakfast className="w-8 h-8 text-green-600 " />
    },
    {
        id:3,
        name:"Soups",
        icon:<TbSoup className="w-8 h-8 text-green-600 " />
    },
    {
        id:4,
        name:"Pasta",
        icon:<CiBowlNoodles className="w-8 h-8 text-green-600 " />
    },
    {
        id:5,
        name:"Main_Course",
        icon:<MdOutlineFoodBank className="w-8 h-8 text-green-600 " />
    },
    {
        id:6,
        name:"Pizza",
        icon:<GiFullPizza className="w-8 h-8 text-green-600 " />
    },
    {
        id:7,
        name:"Burger",
        icon:<PiHamburgerFill className="w-8 h-8 text-green-600 " />
    },
]

export default Categories;